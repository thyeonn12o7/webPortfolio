"use client";

import React from "react";
import { MapContainer } from "@/components/map/MapContainer";
import { MobileListView } from "@/components/mobile/MobileListView";
import { ProjectModal } from "@/components/modals/ProjectModal";
import { ResumeModal } from "@/components/modals/ResumeModal";
import { ContactModal } from "@/components/modals/ContactModal";
import { useMapStore } from "@/store/mapStore";
import { useMediaQuery } from "@/hooks/useMediaQuery";

export default function MapPage() {
  const { currentZone, characterPosition, isModalOpen, modalType, closeModal } = useMapStore();
  const isMobile = useMediaQuery("(max-width: 768px)");

  // Mobile view: Show list-based layout
  if (isMobile) {
    return <MobileListView />;
  }

  // Desktop view: Show interactive map
  return (
    <div className="relative min-h-screen bg-background-darker font-display text-white overflow-hidden select-none flex flex-col">
      {/* CRT Overlay */}
      <div className="fixed inset-0 crt-overlay z-50 pointer-events-none opacity-40"></div>

      {/* Top Navigation Bar */}
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-border-color bg-background-dark/80 backdrop-blur-md px-6 py-3 z-40">
        <div className="flex items-center gap-4 text-white">
          <div className="size-6 text-primary-cyan">
            <span className="text-3xl">◆</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em] uppercase">
              PLAYER: DEVELOPER
            </h2>
            <p className="text-[10px] text-primary-cyan font-mono tracking-widest">
              SYSTEM_VERSION: 2.0.4
            </p>
          </div>
        </div>
        <div className="flex flex-1 justify-end gap-6 items-center">
          <nav className="hidden md:flex items-center gap-8">
            <button className="text-text-dim hover:text-primary-cyan transition-colors text-xs font-bold tracking-widest flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  currentZone === "desk" ? "bg-primary-cyan" : "bg-primary-cyan/40 border border-primary-cyan/40"
                }`}
              ></span>
              DESK_ZONE
            </button>
            <button className="text-text-dim hover:text-primary-cyan transition-colors text-xs font-bold tracking-widest flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  currentZone === "showroom"
                    ? "bg-primary-cyan"
                    : "bg-transparent border border-primary-cyan/40"
                }`}
              ></span>
              SHOWROOM_ZONE
            </button>
            <button className="text-text-dim hover:text-primary-cyan transition-colors text-xs font-bold tracking-widest flex items-center gap-2">
              <span
                className={`size-1.5 rounded-full ${
                  currentZone === "relax" ? "bg-primary-cyan" : "bg-transparent border border-primary-cyan/40"
                }`}
              ></span>
              RELAX_ZONE
            </button>
          </nav>
          <div className="h-8 w-px bg-border-color mx-2"></div>
          <button className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary-cyan text-background-dark text-xs font-bold tracking-[0.05em] uppercase hover:brightness-110 transition-all shadow-[0_0_15px_rgba(0,185,209,0.3)]">
            <span>Quick Menu (ESC)</span>
          </button>
          <div
            className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary-cyan/20"
            style={{ backgroundColor: "#4F46E5" }}
          ></div>
        </div>
      </header>

      {/* Main Game Map */}
      <MapContainer />

      {/* HUD: Control Legend (Bottom Left) */}
      <div className="absolute bottom-6 left-6 flex flex-col gap-4 z-20">
        <div className="bg-background-dark/80 backdrop-blur-md border border-border-color rounded-xl p-4 flex flex-col gap-3">
          <div className="text-[10px] text-primary-cyan font-bold uppercase tracking-widest mb-1">
            Movement
          </div>
          <div className="grid grid-cols-3 gap-1 w-fit mx-auto">
            <div></div>
            <div className="size-8 border border-primary-cyan/60 rounded flex items-center justify-center text-xs font-bold bg-primary-cyan/10">
              W
            </div>
            <div></div>
            <div className="size-8 border border-primary-cyan/60 rounded flex items-center justify-center text-xs font-bold bg-primary-cyan/10">
              A
            </div>
            <div className="size-8 border border-primary-cyan/60 rounded flex items-center justify-center text-xs font-bold bg-primary-cyan/10">
              S
            </div>
            <div className="size-8 border border-primary-cyan/60 rounded flex items-center justify-center text-xs font-bold bg-primary-cyan/10">
              D
            </div>
          </div>
          <div className="h-px bg-border-color my-1"></div>
          <div className="flex items-center justify-between text-[10px] font-medium">
            <span className="text-text-dim uppercase">Interact</span>
            <span className="text-primary-cyan border border-primary-cyan/40 px-1.5 py-0.5 rounded ml-4 font-bold">
              E
            </span>
          </div>
        </div>
      </div>

      {/* Status Bar Footer */}
      <footer className="h-8 bg-background-dark border-t border-border-color px-6 flex items-center justify-between text-[10px] font-mono tracking-wider text-text-dim uppercase">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span> SYSTEM ONLINE
          </span>
          <span className="flex items-center gap-2">
            <span className="text-[12px]">📡</span> PING: 12ms
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-primary-cyan">
            LOC: {currentZone === "none" ? "EXPLORING" : currentZone.toUpperCase()}
          </span>
          <span>
            COORD: [{Math.round(characterPosition.x)}, {Math.round(characterPosition.y)}]
          </span>
        </div>
      </footer>

      {/* Modals */}
      <ProjectModal
        isOpen={isModalOpen && modalType === "showroom"}
        onClose={closeModal}
      />
      <ResumeModal
        isOpen={isModalOpen && modalType === "desk"}
        onClose={closeModal}
      />
      <ContactModal
        isOpen={isModalOpen && modalType === "relax"}
        onClose={closeModal}
      />
    </div>
  );
}
