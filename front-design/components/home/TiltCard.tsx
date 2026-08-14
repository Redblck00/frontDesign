"use client";

import { useRef } from "react";
import { Box } from "lucide-react";

export default function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);

  const maxRotation = 23;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glare = glareRef.current;

    if (!card || !glare) return;

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * maxRotation;
    const rotateX = ((centerY - y) / centerY) * maxRotation;

    card.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale3d(1.05,1.05,1.05)
    `;

    card.style.boxShadow = `${-rotateY}px ${rotateX}px 30px rgba(0,0,0,.3)`;

    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    glare.style.opacity = "0.15";
    glare.style.background = `
      radial-gradient(
        circle at ${glareX}% ${glareY}%,
        rgba(255,255,255,.8),
        transparent 60%
      )
    `;
  };

  const handleLeave = () => {
    const card = cardRef.current;
    const glare = glareRef.current;

    if (!card || !glare) return;

    card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    card.style.boxShadow = "none";
    glare.style.opacity = "0";
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-slate-950"
      style={{ perspective: "800px" }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleLeave}
        className="
          relative
          h-[280px]
          w-[320px]
          cursor-pointer
          overflow-hidden
          rounded-2xl
          border
          border-slate-700
          bg-gradient-to-br
          from-slate-800
          via-slate-800
          to-slate-900
          transition-all
          duration-100
        "
        style={{ transformStyle: "preserve-3d" }}
      >
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
        />

        <div className="relative z-10 flex h-full flex-col justify-between p-8 text-white">
          <div>
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20">
              <Box className="text-blue-500" size={24} />
            </div>

            <h3 className="mb-2 text-xl font-bold">
              3D Tilt Card
            </h3>

            <p className="text-sm text-slate-400">
              Move your mouse over this card to see the 3D tilt effect in
              action.
            </p>
          </div>

          <div className="flex items-center gap-3 pt-8">
            <div className="h-8 w-8 rounded-full bg-blue-500/30" />

            <div>
              <div className="text-xs font-medium">
                Hover to interact
              </div>

              <div className="text-xs text-slate-500">
                Mouse-driven 3D transform
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}