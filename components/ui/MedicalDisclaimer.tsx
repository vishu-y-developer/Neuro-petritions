import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface MedicalDisclaimerProps {
  variant?: "inline" | "block";
  className?: string;
  text?: string;
}

const defaultText =
  "The information on this website is intended for general educational purposes only and does not constitute medical advice, diagnosis, or treatment. Always consult a qualified medical professional for advice specific to your child's health. Do not disregard professional medical advice or delay seeking it because of information found on this website.";

export function MedicalDisclaimer({
  variant = "block",
  className,
  text = defaultText,
}: MedicalDisclaimerProps) {
  if (variant === "inline") {
    return (
      <p className={cn("text-xs text-[#8fa5a8] italic leading-relaxed", className)}>
        <Info className="inline w-3.5 h-3.5 mr-1 -mt-0.5" aria-hidden="true" />
        {text}
      </p>
    );
  }

  return (
    <aside
      className={cn(
        "flex gap-3 p-4 bg-[#EAF4FA] border border-[#3C8D8B]/20 rounded-xl",
        className
      )}
      aria-label="Medical disclaimer"
    >
      <Info
        className="w-5 h-5 text-[#3C8D8B] shrink-0 mt-0.5"
        aria-hidden="true"
      />
      <p className="text-sm text-[#5E7072] leading-relaxed">{text}</p>
    </aside>
  );
}
