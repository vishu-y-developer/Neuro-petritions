import { cn } from "@/lib/utils";
import { Breadcrumbs } from "./Breadcrumbs";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  variant?: "default" | "mint" | "sky" | "peach" | "lavender";
  className?: string;
}

const variantStyles: Record<string, string> = {
  default: "bg-gradient-to-br from-[#F5FAF9] via-[#FFFDF9] to-[#F2F7FC]",
  mint: "bg-gradient-to-br from-[#F5FAF9] to-[#DDF3F1]/60",
  sky: "bg-gradient-to-br from-[#F2F7FC] to-[#EAF3FF]",
  peach: "bg-gradient-to-br from-[#FFF5F0] to-[#FFB59F]/50",
  lavender: "bg-gradient-to-br from-[#EEE9FF]/40 to-[#EEE9FF]/70",
};

export function PageHero({
  badge,
  title,
  subtitle,
  breadcrumbs,
  variant = "default",
  className,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "py-14 sm:py-18 border-b border-[#DCE8E7]",
        variantStyles[variant],
        className
      )}
      aria-label="Page introduction"
    >
      <div className="container-clinic">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbs} />
          </div>
        )}
        {badge && (
          <div className="mb-4">
            <span className="badge-primary">{badge}</span>
          </div>
        )}
        <h1
          className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#163334] leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-[#4F6465] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
