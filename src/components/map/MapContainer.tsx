"use client";

import React from "react";
import { Character } from "./Character";
import { ZONES, MAP_WIDTH, MAP_HEIGHT } from "@/lib/zones";
import { FaLaptop, FaProjectDiagram, FaCoffee } from "react-icons/fa";

export const MapContainer: React.FC = () => {
  return (
    <div className="relative flex-1 bg-[#0a0f0f] overflow-hidden pixel-grid flex items-center justify-center">
      {/* Map area */}
      <div
        className="relative border-2 border-border-color bg-[#0d1415] shadow-2xl overflow-hidden rounded-xl"
        style={{
          width: `${MAP_WIDTH}px`,
          height: `${MAP_HEIGHT}px`,
        }}
      >
        {/* Desk Zone */}
        <div
          className="absolute border border-dashed border-primary-cyan/20 flex flex-col items-center justify-center bg-surface-dark/30 group transition-all hover:bg-surface-dark/50"
          style={{
            left: `${ZONES.desk.x}px`,
            top: `${ZONES.desk.y}px`,
            width: `${ZONES.desk.width}px`,
            height: `${ZONES.desk.height}px`,
          }}
        >
          <div className="absolute -top-8 left-0 text-primary-cyan font-bold text-xs tracking-widest flex items-center gap-2 uppercase">
            <FaLaptop /> Desk_Zone
          </div>
          {/* Pixel Desktop Visual */}
          <div className="w-32 h-20 bg-surface-dark border-2 border-primary-cyan/40 rounded-sm relative glow-cyan flex items-center justify-center cursor-pointer">
            <div className="w-24 h-12 bg-primary-cyan/10 flex flex-col gap-1 p-2">
              <div className="w-full h-1 bg-primary-cyan/40"></div>
              <div className="w-2/3 h-1 bg-primary-cyan/40"></div>
              <div className="w-4/5 h-1 bg-primary-cyan/40"></div>
            </div>
          </div>
          <div className="w-40 h-10 bg-surface-dark/60 mt-4 rounded-full border border-border-color"></div>
        </div>

        {/* Showroom Zone */}
        <div
          className="absolute border border-dashed border-primary-cyan/20 flex flex-col items-center justify-center bg-surface-dark/20 group"
          style={{
            left: `${ZONES.showroom.x}px`,
            top: `${ZONES.showroom.y}px`,
            width: `${ZONES.showroom.width}px`,
            height: `${ZONES.showroom.height}px`,
          }}
        >
          <div className="absolute -top-8 left-0 text-primary-cyan font-bold text-xs tracking-widest flex items-center gap-2 uppercase">
            <FaProjectDiagram /> Showroom_Zone
          </div>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-24 h-40 bg-surface-dark border-2 rounded-lg shadow-inner flex flex-col items-center justify-end p-2 transition-transform hover:-translate-y-2 ${
                  i === 2 ? "border-primary-cyan/60 glow-cyan" : "border-primary-cyan/30"
                }`}
              >
                <div className={`w-16 h-16 rounded-md mb-2 ${i === 2 ? "bg-primary-cyan/40" : "bg-primary-cyan/20"}`}></div>
                <div className={`w-full h-2 ${i === 2 ? "bg-primary-cyan/60" : "bg-primary-cyan/40"}`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Relax Zone */}
        <div
          className="absolute border border-dashed border-primary-cyan/20 flex flex-col items-center justify-center bg-surface-dark/30 group"
          style={{
            left: `${ZONES.relax.x}px`,
            top: `${ZONES.relax.y}px`,
            width: `${ZONES.relax.width}px`,
            height: `${ZONES.relax.height}px`,
          }}
        >
          <div className="absolute -top-8 right-0 text-primary-cyan font-bold text-xs tracking-widest flex items-center gap-2 uppercase">
            Relax_Zone <FaCoffee />
          </div>
          <div className="flex gap-8 items-center">
            <div className="w-32 h-20 bg-surface-dark border-2 border-border-color rounded-xl flex items-center justify-center">
              <span className="text-text-dim text-4xl">🪑</span>
            </div>
            <div className="size-16 bg-surface-dark border-2 border-primary-cyan/40 rounded-full flex items-center justify-center animate-pulse">
              <span className="text-primary-cyan">☕</span>
            </div>
          </div>
        </div>

        {/* Character */}
        <Character />
      </div>
    </div>
  );
};
