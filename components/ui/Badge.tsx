import { ReactNode } from "react";

type BadgeVariant = "green" | "cream" | "blue" | "gray";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
}

const variants: Record<BadgeVariant, string> = {
  green: "bg-[#D9EEE4] border-[#2E865E]/20 text-[#2E865E]",
  cream: "bg-[#FFC77D]/20 border-[#FFC77D] text-[#B07A30]",
  blue:  "bg-[#87CEEA]/15 border-[#87CEEA]/30 text-[#3A8FAA]",
  gray:  "bg-[#F7F7F7] border-gray-200 text-gray-600",
};

const dotColors: Record<BadgeVariant, string> = {
  green: "bg-[#2E865E]",
  cream: "bg-[#FFC77D]",
  blue:  "bg-[#87CEEA]",
  gray:  "bg-gray-400",
};

export default function Badge({ children, variant = "green", dot = false }: BadgeProps) {
  return (
    <div className={`inline-flex items-center gap-2 border rounded-full px-4 py-1.5 text-xs font-semibold ${variants[variant]}`}>
      {dot && <span className={`w-2 h-2 rounded-full animate-pulse ${dotColors[variant]}`} />}
      {children}
    </div>
  );
}
