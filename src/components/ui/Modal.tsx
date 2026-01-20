"use client";

import React, { useEffect } from "react";
import clsx from "clsx";
import { IoClose } from "react-icons/io5";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
  showCloseButton?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  size = "md",
  children,
  showCloseButton = true,
}) => {
  // Handle ESC key press
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"></div>

      {/* Modal Content */}
      <div
        className={clsx(
          "relative w-full bg-surface-dark rounded-xl shadow-2xl",
          "border border-primary-cyan/30",
          "animate-in slide-in-from-bottom-4 fade-in duration-300",
          "overflow-hidden flex flex-col",

          // Size variants
          {
            "max-w-sm": size === "sm",
            "max-w-2xl": size === "md",
            "max-w-4xl": size === "lg",
            "max-w-6xl max-h-[90vh]": size === "xl",
          }
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-primary-cyan/20">
            {title && (
              <h2 className="text-white text-xl font-bold tracking-wider uppercase glow-text">
                {title}
              </h2>
            )}
            {showCloseButton && (
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded bg-primary-cyan/10 border border-primary-cyan/40 hover:bg-primary-cyan/30 transition-all text-white hover:text-background-dark"
                aria-label="Close modal"
              >
                <IoClose size={24} />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-6">
          {children}
        </div>
      </div>
    </div>
  );
};
