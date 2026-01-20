"use client";

import React, { useEffect, useCallback, useRef } from "react";
import { useMapStore } from "@/store/mapStore";
import {
  MOVE_SPEED,
  MAP_WIDTH,
  MAP_HEIGHT,
  CHARACTER_SIZE,
  checkZone,
} from "@/lib/zones";

export const Character: React.FC = () => {
  const { characterPosition, setCharacterPosition, setCurrentZone, currentZone, openModal } =
    useMapStore();
  const keysPressed = useRef<Set<string>>(new Set());
  const animationFrameId = useRef<number>();

  // Handle key down
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) {
      keysPressed.current.add(key);
      e.preventDefault();
    }

    // Handle interaction (E key)
    if (key === "e" && currentZone !== "none") {
      openModal(currentZone as Exclude<typeof currentZone, "none">);
    }
  }, [currentZone, openModal]);

  // Handle key up
  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const key = e.key.toLowerCase();
    keysPressed.current.delete(key);
  }, []);

  // Movement loop
  const updatePosition = useCallback(() => {
    let newX = characterPosition.x;
    let newY = characterPosition.y;

    // Calculate new position based on pressed keys
    if (keysPressed.current.has("w") || keysPressed.current.has("arrowup")) {
      newY -= MOVE_SPEED;
    }
    if (keysPressed.current.has("s") || keysPressed.current.has("arrowdown")) {
      newY += MOVE_SPEED;
    }
    if (keysPressed.current.has("a") || keysPressed.current.has("arrowleft")) {
      newX -= MOVE_SPEED;
    }
    if (keysPressed.current.has("d") || keysPressed.current.has("arrowright")) {
      newX += MOVE_SPEED;
    }

    // Boundary check
    newX = Math.max(0, Math.min(MAP_WIDTH - CHARACTER_SIZE, newX));
    newY = Math.max(0, Math.min(MAP_HEIGHT - CHARACTER_SIZE, newY));

    // Update position if changed
    if (newX !== characterPosition.x || newY !== characterPosition.y) {
      setCharacterPosition({ x: newX, y: newY });

      // Check zone
      const zone = checkZone({ x: newX, y: newY });
      setCurrentZone(zone as typeof currentZone);
    }

    animationFrameId.current = requestAnimationFrame(updatePosition);
  }, [characterPosition, setCharacterPosition, setCurrentZone]);

  // Setup event listeners and animation loop
  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keyup", handleKeyUp);

    animationFrameId.current = requestAnimationFrame(updatePosition);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keyup", handleKeyUp);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [handleKeyDown, handleKeyUp, updatePosition]);

  return (
    <div
      className="absolute transition-none"
      style={{
        left: `${characterPosition.x}px`,
        top: `${characterPosition.y}px`,
        width: `${CHARACTER_SIZE}px`,
        height: `${CHARACTER_SIZE}px`,
      }}
    >
      {/* Character sprite */}
      <div className="relative size-full">
        {/* Shadow/Trail */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-primary-cyan/30 blur-sm rounded-full"></div>

        {/* Character body */}
        <div className="size-12 bg-primary-cyan rounded-sm border-2 border-white flex items-center justify-center relative overflow-hidden hover:scale-110 transition-transform">
          <div className="w-full h-full bg-gradient-to-t from-primary-cyan to-cyan-200"></div>
          <div className="absolute top-2 w-full h-3 bg-black/20"></div>
        </div>

        {/* Interaction tooltip */}
        {currentZone !== "none" && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-primary-cyan px-3 py-1 rounded text-background-dark text-[10px] font-bold whitespace-nowrap shadow-lg glow-cyan animate-in fade-in slide-in-from-bottom-2 duration-200">
            PRESS [E] TO INTERACT
          </div>
        )}
      </div>
    </div>
  );
};
