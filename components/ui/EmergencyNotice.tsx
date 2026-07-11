import { AlertTriangle, Phone } from "lucide-react";
import { CLINIC } from "@/lib/constants";

interface EmergencyNoticeProps {
  variant?: "banner" | "card";
}

export function EmergencyNotice({ variant = "card" }: EmergencyNoticeProps) {
  if (variant === "banner") {
    return (
      <div className="bg-[#FFF5F0] border-y border-[#F47C6C]/20" role="alert" aria-live="polite">
        <div className="container-clinic py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#F47C6C] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-700 text-[#163334] mb-0.5" style={{ fontFamily: "var(--font-heading)" }}>Emergency Notice</p>
              <p className="text-sm text-[#4F6465] leading-relaxed">
                This clinic website is not intended for medical emergencies. If your child is experiencing a prolonged seizure, loss of consciousness, difficulty breathing, sudden severe weakness, or any life-threatening condition —{" "}
                <strong className="text-[#F47C6C] font-700">contact local emergency services immediately (112) or go to the nearest hospital emergency department.</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="bg-[#FFF5F0] border border-[#F47C6C]/20 rounded-2xl p-6 sm:p-8" aria-label="Emergency notice" role="alert">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-[#F47C6C]/10 rounded-xl flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5 text-[#F47C6C]" aria-hidden="true" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-700 text-[#163334] mb-2" style={{ fontFamily: "var(--font-jakarta)" }}>
            This is not an emergency service
          </h3>
          <p className="text-sm text-[#4F6465] leading-relaxed mb-4">
            If your child is experiencing any of the following, do not wait — contact emergency services immediately:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#4F6465] mb-4" role="list">
            {[
              "Seizure lasting more than 5 minutes",
              "Loss of consciousness",
              "Difficulty breathing",
              "Sudden severe weakness or paralysis",
              "Severe head injury",
              "Unresponsiveness or confusion",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 bg-[#F47C6C] rounded-full shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F47C6C] text-white rounded-xl text-sm font-600 hover:bg-[#DE6658] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-md hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47C6C] focus-visible:ring-offset-2"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            Call Emergency: 112
          </a>
        </div>
      </div>
    </section>
  );
}
