import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  const all = [{ label: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 flex-wrap">
      {all.map((item, index) => {
        const isLast = index === all.length - 1;
        return (
          <div key={index} className="flex items-center gap-1.5">
            {index > 0 && (
              <ChevronRight className="w-3.5 h-3.5 text-[#8fa5a8]" aria-hidden="true" />
            )}
            {isLast ? (
              <span className="text-sm font-500 text-[#203234]" aria-current="page">
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href!}
                className="text-sm text-[#5E7072] hover:text-[#3C8D8B] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#3C8D8B] rounded"
              >
                {index === 0 ? (
                  <span className="flex items-center gap-1">
                    <Home className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="sr-only">Home</span>
                  </span>
                ) : (
                  item.label
                )}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
