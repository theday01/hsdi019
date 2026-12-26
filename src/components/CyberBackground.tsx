"use client";

export function CyberBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-obsidian"
    >
      {/* Subtle architectural grid */}
      <div className="cyber-grid-bg absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_85%_70%_at_50%_20%,#000_35%,transparent_100%)]" />

      {/* Neon ambient glows */}
      <div className="absolute -top-40 start-1/4 h-[520px] w-[520px] rounded-full bg-cyber-green/12 blur-[140px]" />
      <div className="absolute top-1/4 -end-32 h-[540px] w-[540px] rounded-full bg-cyber-cyan/10 blur-[150px]" />
      <div className="absolute bottom-0 start-0 h-[460px] w-[460px] rounded-full bg-cyber-purple/12 blur-[150px]" />

      {/* Faint CRT scanline texture */}
      <div className="cyber-scanlines absolute inset-0 opacity-50" />
    </div>
  );
}
