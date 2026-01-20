"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function IntroPage() {
  const [progress, setProgress] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    router.push("/map");
  };

  return (
    <div className="relative min-h-screen bg-background-darker font-display overflow-hidden select-none">
      {/* CRT Overlay */}
      <div className="fixed inset-0 crt-overlay z-50 pointer-events-none opacity-40"></div>
      <div className="scanline"></div>

      {/* Parallax Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[#101818] opacity-90"></div>
        <div className="absolute inset-0 opacity-10 pixel-grid"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="flex items-center justify-between px-10 py-6">
          <div className="flex items-center gap-4 text-white">
            <div className="size-8 flex items-center justify-center bg-primary-cyan rounded">
              <span className="text-background-dark font-bold text-xl">◆</span>
            </div>
            <div className="flex flex-col">
              <h2 className="text-white text-lg font-bold leading-tight tracking-wider uppercase glow-text">
                Developer Studio
              </h2>
              <span className="text-[10px] text-primary-cyan/60 font-mono tracking-[0.2em]">
                S_LEVEL: 01-PROTOTYPE
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="flex min-w-[100px] items-center justify-center rounded bg-primary-cyan text-background-dark text-[10px] font-black leading-normal tracking-widest px-3 h-8">
              VER 1.0.0
            </button>
            <button className="flex min-w-[100px] items-center justify-center rounded border border-primary-cyan/30 bg-primary-cyan/10 text-primary-cyan text-[10px] font-black leading-normal tracking-widest px-3 h-8">
              BUILD: SUCCESS
            </button>
          </div>
        </header>

        {/* Center Stage */}
        <main className="flex-1 flex flex-col items-center justify-center px-4 -mt-12">
          {/* Title */}
          <div className="mb-12 text-center">
            <p className="text-accent-magenta text-sm font-bold tracking-[0.5em] mb-2 glow-text">
              NEW WORLD DETECTED
            </p>
            <h1 className="text-white tracking-tighter text-6xl md:text-8xl font-black leading-[0.9] text-center max-w-4xl px-4 uppercase italic">
              WELCOME TO <br />
              <span className="text-primary-cyan glow-text">YOUR</span> WORLD
            </h1>
          </div>

          {/* Loading & Action Area */}
          <div className="w-full max-w-md flex flex-col gap-8">
            {/* Progress Bar */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <p className="text-primary-cyan text-[10px] font-bold tracking-[0.3em]">
                    INITIALIZING SYSTEMS...
                  </p>
                  <p className="text-white/40 text-[9px] uppercase">
                    Mapping nodes and sectors
                  </p>
                </div>
                <p className="text-white text-xl font-black tracking-tighter italic">
                  {progress}%
                </p>
              </div>

              {/* Segmented Bar */}
              <div className="h-6 w-full bg-white/5 p-1 rounded-sm flex gap-1">
                {Array.from({ length: 10 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-full flex-1 transition-all duration-300 ${
                      progress >= (i + 1) * 10
                        ? "bg-primary-cyan shadow-[0_0_10px_rgba(0,185,209,0.5)]"
                        : "bg-transparent"
                    }`}
                  />
                ))}
              </div>

              <p className="text-accent-magenta text-[10px] font-bold tracking-[0.2em] text-center mt-1">
                {progress === 100
                  ? "LINK ESTABLISHED. READY TO START."
                  : "LOADING RESOURCES..."}
              </p>
            </div>

            {/* Enter Button */}
            {progress === 100 && (
              <div className="flex justify-center group animate-in fade-in duration-500">
                <button
                  onClick={handleEnter}
                  className="relative group flex flex-col items-center gap-4 cursor-pointer"
                >
                  {/* Decorative border */}
                  <div className="absolute -inset-4 border border-primary-cyan/20 rounded-xl group-hover:border-primary-cyan/50 transition-all duration-500"></div>
                  <div className="flex items-center justify-center px-16 py-5 bg-primary-cyan rounded-lg text-background-dark transition-transform active:scale-95 hover:bg-white duration-300 shadow-[0_0_30px_rgba(0,185,209,0.4)]">
                    <span className="text-2xl font-black tracking-[0.2em] italic">
                      ENTER
                    </span>
                    <span className="ml-4 text-3xl font-bold">→</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm text-primary-cyan">🎧</span>
                    <span className="text-[9px] text-white tracking-widest font-bold uppercase">
                      AUDIO RECOMMENDED
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="p-10 flex flex-col md:flex-row justify-between items-end md:items-center text-white/40 gap-6">
          <div className="flex gap-10">
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-primary-cyan uppercase mb-1">
                Navigation
              </span>
              <span className="text-xs uppercase tracking-tighter">
                Keyboard/Mouse Enabled
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-primary-cyan uppercase mb-1">
                Location
              </span>
              <span className="text-xs uppercase tracking-tighter">
                Sector 7, Cyberspace
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold tracking-widest uppercase">
              © 2024 Developer Studio
            </p>
            <p className="text-[9px] opacity-50 uppercase mt-1 italic">
              Crafted with precision in the digital void
            </p>
          </div>
        </footer>
      </div>

      {/* Corner Decals */}
      <div className="fixed top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-primary-cyan/20 m-4 pointer-events-none"></div>
      <div className="fixed top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-primary-cyan/20 m-4 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-primary-cyan/20 m-4 pointer-events-none"></div>
      <div className="fixed bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-primary-cyan/20 m-4 pointer-events-none"></div>
    </div>
  );
}
