interface SectionHeadingProps {
  badge?: string;
  badgeVariant?: "green" | "cream" | "blue" | "gray";
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean; // for dark backgrounds
}

const badgeStyles = {
  green: "bg-[#D9EEE4] border-[#2E865E]/20 text-[#2E865E]",
  cream: "bg-[#FFC77D]/20 border-[#FFC77D] text-[#B07A30]",
  blue:  "bg-[#87CEEA]/15 border-[#87CEEA]/30 text-[#3A8FAA]",
  gray:  "bg-white border-gray-200 text-gray-600",
};

export default function SectionHeading({
  badge, badgeVariant = "green", title, subtitle,
  align = "center", light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-3 mb-14 ${alignClass}`}>
      {badge && (
        <div className={`inline-flex items-center border rounded-full px-4 py-1.5 text-xs font-semibold ${badgeStyles[badgeVariant]}`}>
          {badge}
        </div>
      )}
      <h2 className={`text-4xl md:text-5xl font-extrabold leading-tight ${light ? "text-white" : "text-gray-900"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-xl ${light ? "text-white/70" : "text-gray-500"} ${align === "center" ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
