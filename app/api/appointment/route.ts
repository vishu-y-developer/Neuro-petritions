import { NextRequest, NextResponse } from "next/server";
import { appointmentSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate with Zod
    const result = appointmentSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { 
          success: false, 
          message: "Validation failed",
          errors: result.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = result.data;

    // ============================================================
    // INTEGRATION POINT
    // Connect one of the following services to send actual emails:
    //
    // Option 1: Resend
    //   import { Resend } from "resend";
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({ from: "...", to: "...", subject: "...", html: "..." });
    //
    // Option 2: Formspree
    //   await fetch("https://formspree.io/f/{YOUR_FORM_ID}", { method: "POST", body: ... })
    //
    // Option 3: EmailJS (client-side preferred)
    //   Use @emailjs/browser on the client component instead
    //
    // Option 4: Supabase
    //   await supabase.from("appointments").insert({ ...data })
    //
    // See README.md for full integration instructions.
    // ============================================================

    // Demo: Log sanitized data (never log sensitive info in production)
    console.info("[DEMO] Appointment request received:", {
      parentName: data.parentName,
      childAge: data.childAge,
      consultationType: data.consultationType,
      preferredDate: data.preferredDate,
    });

    return NextResponse.json({
      success: true,
      message: "Appointment request received. The clinic team will contact you to confirm availability.",
    });
  } catch (error) {
    console.error("[Appointment API] Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
