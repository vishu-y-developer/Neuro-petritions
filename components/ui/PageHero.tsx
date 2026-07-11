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
  default: "bg-gradient-to-br from-[#EAF7F4] via-[#FCFDFD] to-[#EAF4FA]",
  mint: "bg-gradient-to-br from-[#EAF7F4] to-[#d4f0ea]",
  sky: "bg-gradient-to-br from-[#EAF4FA] to-[#d4eaf7]",
  peach: "bg-gradient-to-br from-[#FCEDE5] to-[#f9ddd0]",
  lavender: "bg-gradient-to-br from-[#F2EEFA] to-[#e5daf7]",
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
        "py-14 sm:py-18 border-b border-[#DDEAE8]",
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
          className="text-3xl sm:text-4xl lg:text-5xl font-800 text-[#203234] leading-tight tracking-tight max-w-3xl"
          style={{ fontFamily: "var(--font-jakarta)" }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-base sm:text-lg text-[#5E7072] leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
