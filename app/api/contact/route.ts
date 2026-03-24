import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ success: false, error: "Missing name, email, or message" }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: "Invalid email address" }, { status: 400 });
    }

    // 1️⃣ EMAIL TO YOU (ADMIN)
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: "jamesagu2001@gmail.com",
      subject: "🚀 New Client Inquiry",
      html: `
        <div style="font-family: Arial, sans-serif; background:#f9fafb; padding:40px;">
          <div style="max-width:600px;margin:auto;background:#fff;border-radius:12px;overflow:hidden;">
            <div style="background:#123700;padding:20px;text-align:center;">
              <h1 style="color:#fff;margin:0;">New Message</h1>
            </div>
            <div style="padding:25px;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Message:</strong></p>
              <div style="background:#f3f4f6;padding:15px;border-radius:8px;">
                ${message}
              </div>
            </div>
          </div>
        </div>
      `,
    });

    // 2️⃣ CONFIRMATION EMAIL TO CLIENT
    try {
      await resend.emails.send({
        from: "onboarding@resend.dev",
        to: email,
        subject: "We received your message 🚀",
        html: `
          <div style="font-family: Arial, sans-serif; background:#f9fafb; padding:40px;">
            <div style="max-width:600px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 10px 25px rgba(0,0,0,0.05);">
              <div style="background:#123700;padding:25px;text-align:center;">
                <h1 style="color:#ffffff;margin:0;">5/12 Creatives</h1>
                <p style="color:#d1d5db;font-size:14px;margin-top:5px;">We build brands people remember.</p>
              </div>
              <div style="padding:30px;">
                <h2 style="color:#0F172A;">Hi ${name}, 👋</h2>
                <p style="color:#374151; line-height:1.6; margin-top:10px;">Thanks for reaching out to us. We've received your message and our team will get back to you shortly.</p>
                <div style="background:#f3f4f6;padding:15px;border-radius:8px;margin:20px 0;">
                  <p style="margin:0; font-size:14px; color:#6B7280;">Your Message:</p>
                  <p style="margin-top:8px; color:#111827;">${message}</p>
                </div>
                <p style="color:#374151; line-height:1.6;">If your request is urgent, feel free to reply directly to this email.</p>
                <div style="margin-top:30px;text-align:center;">
                  <a href="https://yourdomain.com/contact" style="background:#8C2F2F;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:600;">Visit Our Website</a>
                </div>
              </div>
              <div style="background:#f9fafb;padding:20px;text-align:center;"><p style="font-size:12px;color:#6B7280;">© ${new Date().getFullYear()} 5/12 Creatives</p></div>
            </div>
          </div>
        `,
      });

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Confirmation email error:", error);
      return NextResponse.json({ success: true, warning: "Confirmation email failed", error: String(error) });
    }
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}

