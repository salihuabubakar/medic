import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "cream" | "outline";
type Size    = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
}

const variants: Record<Variant, string> = {
  primary:   "bg-[#2E865E] text-white hover:bg-[#236B4A] shadow-lg shadow-[#2E865E]/20",
  secondary: "bg-white text-[#2E865E] border-2 border-[#2E865E] hover:bg-[#D9EEE4]",
  cream:     "bg-[#FFC77D] text-white hover:bg-[#F0A94A] shadow-lg shadow-[#FFC77D]/30",
  outline:   "bg-transparent text-gray-700 border-2 border-gray-200 hover:border-[#2E865E] hover:text-[#2E865E]",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-sm",
  md: "px-8 py-3.5 text-sm",
  lg: "px-10 py-4 text-base",
};

export default function Button({
  children, variant = "primary", size = "md",
  href, onClick, className = "", disabled = false, type = "button",
}: ButtonProps) {
  const base = `inline-flex items-center justify-center font-bold rounded-full transition-all hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${sizes[size]} ${disabled ? "opacity-50 cursor-not-allowed pointer-events-none" : ""} ${className}`;

  if (href) return <a href={href} className={base}>{children}</a>;
  return <button type={type} onClick={onClick} disabled={disabled} className={base}>{children}</button>;
}
