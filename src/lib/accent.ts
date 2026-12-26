export type AccentKey = "green" | "cyan" | "purple" | "amber";

export const ACCENT_STYLES: Record<
  AccentKey,
  {
    text: string;
    border: string;
    borderHover: string;
    bgSoft: string;
    dot: string;
    glow: string;
    bar: string;
    badge: string;
    hex: string;
  }
> = {
  green: {
    text: "text-cyber-green",
    border: "border-cyber-green/35",
    borderHover: "hover:border-cyber-green/80",
    bgSoft: "bg-cyber-green/10",
    dot: "bg-cyber-green",
    glow: "shadow-[0_0_24px_rgba(0,255,163,0.16)]",
    bar: "bg-gradient-to-r from-[#00FFA3] to-[#00E5FF]",
    badge: "bg-[#00FFA3]/12 text-[#6EE7B7] border-[#00FFA3]/35",
    hex: "#00FFA3",
  },
  cyan: {
    text: "text-cyber-cyan",
    border: "border-cyber-cyan/35",
    borderHover: "hover:border-cyber-cyan/80",
    bgSoft: "bg-cyber-cyan/10",
    dot: "bg-cyber-cyan",
    glow: "shadow-[0_0_24px_rgba(0,229,255,0.16)]",
    bar: "bg-gradient-to-r from-[#00E5FF] to-[#3B82F6]",
    badge: "bg-[#00E5FF]/12 text-[#67E8F9] border-[#00E5FF]/35",
    hex: "#00E5FF",
  },
  purple: {
    text: "text-cyber-purple",
    border: "border-cyber-purple/35",
    borderHover: "hover:border-cyber-purple/80",
    bgSoft: "bg-cyber-purple/10",
    dot: "bg-cyber-purple",
    glow: "shadow-[0_0_24px_rgba(168,85,247,0.18)]",
    bar: "bg-gradient-to-r from-[#A855F7] to-[#00E5FF]",
    badge: "bg-[#A855F7]/14 text-[#D8B4FE] border-[#A855F7]/35",
    hex: "#A855F7",
  },
  amber: {
    text: "text-cyber-amber",
    border: "border-cyber-amber/35",
    borderHover: "hover:border-cyber-amber/80",
    bgSoft: "bg-cyber-amber/10",
    dot: "bg-cyber-amber",
    glow: "shadow-[0_0_24px_rgba(245,158,11,0.16)]",
    bar: "bg-gradient-to-r from-[#F59E0B] to-[#00FFA3]",
    badge: "bg-[#F59E0B]/14 text-[#FCD34D] border-[#F59E0B]/35",
    hex: "#F59E0B",
  },
};
