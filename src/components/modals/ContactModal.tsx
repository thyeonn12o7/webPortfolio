"use client";

import React, { useState } from "react";
import { Modal, Button } from "@/components/ui";
import { FaPaperPlane } from "react-icons/fa";
import { sendEmail } from "@/lib/email";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus("idle");

    try {
      // Send email using EmailJS
      await sendEmail({
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
      });

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Auto close after success
      setTimeout(() => {
        onClose();
        setStatus("idle");
      }, 2000);
    } catch (error) {
      console.error("Failed to send message:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Incoming Transmission"
      size="lg"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <h1 className="text-white tracking-tight text-3xl font-bold leading-tight uppercase">
            Send Proposal
          </h1>
          <p className="text-text-dim text-sm font-medium leading-normal flex items-center justify-center gap-2">
            <span className="size-2 rounded-full bg-primary-cyan animate-ping"></span>
            Awaiting Mission Intel from Recruiter...
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Field 1: Identifier */}
          <div className="flex flex-col gap-2">
            <label className="flex flex-col w-full">
              <p className="text-primary-cyan text-xs font-bold leading-normal pb-2 uppercase tracking-widest">
                01. Identifier
              </p>
              <div className="flex w-full items-stretch rounded-lg group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="flex w-full min-w-0 flex-1 rounded-lg text-white focus:outline-0 focus:ring-0 border border-terminal-border bg-terminal-dark focus:border-primary-cyan h-14 placeholder:text-text-dim/50 p-4 text-base font-normal leading-normal transition-all"
                  placeholder="Name or Agency"
                />
              </div>
            </label>
          </div>

          {/* Field 2: Comm-Link */}
          <div className="flex flex-col gap-2">
            <label className="flex flex-col w-full">
              <p className="text-primary-cyan text-xs font-bold leading-normal pb-2 uppercase tracking-widest">
                02. Comm-Link
              </p>
              <div className="flex w-full items-stretch rounded-lg group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="flex w-full min-w-0 flex-1 rounded-lg text-white focus:outline-0 focus:ring-0 border border-terminal-border bg-terminal-dark focus:border-primary-cyan h-14 placeholder:text-text-dim/50 p-4 text-base font-normal leading-normal transition-all"
                  placeholder="email@address.com"
                />
              </div>
            </label>
          </div>

          {/* Field 3: Intel/Proposal */}
          <div className="flex flex-col gap-2">
            <label className="flex flex-col w-full">
              <p className="text-primary-cyan text-xs font-bold leading-normal pb-2 uppercase tracking-widest">
                03. Intel / Proposal
              </p>
              <div className="relative group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="flex w-full rounded-lg text-white focus:outline-0 focus:ring-0 border border-terminal-border bg-terminal-dark focus:border-primary-cyan placeholder:text-text-dim/30 p-4 text-base font-normal leading-normal transition-all resize-none"
                  placeholder="Brief the engineer on your mission objectives..."
                ></textarea>
              </div>
            </label>
          </div>

          {/* Status Messages */}
          {status === "success" && (
            <div className="p-4 bg-success/10 border border-success rounded-lg text-success text-sm text-center animate-in fade-in slide-in-from-bottom-2">
              ✓ Transmission successful! Message received.
            </div>
          )}

          {status === "error" && (
            <div className="p-4 bg-destructive/10 border border-destructive rounded-lg text-destructive text-sm text-center animate-in fade-in slide-in-from-bottom-2">
              ✗ Transmission failed. Please retry.
            </div>
          )}

          {/* Submit Button */}
          <div className="flex flex-col items-center pt-4">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={sending}
              className="w-full md:w-auto min-w-[280px] h-16 text-lg gap-3 relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2 uppercase tracking-tighter">
                {sending ? "Transmitting..." : "Transmit Proposal"}
                <FaPaperPlane className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
              {/* Decorative glow */}
              {!sending && (
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              )}
            </Button>
            <p className="mt-4 text-xs text-text-dim uppercase tracking-[0.2em] font-medium opacity-60">
              Status: Terminal Ready
            </p>
          </div>
        </form>
      </div>
    </Modal>
  );
};
