import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  align = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={cn("flex flex-col gap-3", alignClass, className)}>
      {badge && (
        <span className="badge-primary" role="text">
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "text-3xl sm:text-4xl font-800 text-[#163334] leading-tight tracking-tight",
          align === "center" ? "max-w-2xl mx-auto" : "max-w-xl",
          titleClassName
        )}
        style={{ fontFamily: "var(--font-jakarta)" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-base sm:text-lg text-[#4F6465] leading-relaxed",
            align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
