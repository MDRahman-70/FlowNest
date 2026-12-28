import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendEmail(options: {
  to: string;
  subject: string;
  html: string;
}) {
  if (!resend) return { skipped: true };

  await resend.emails.send({
    from: process.env.EMAIL_FROM ?? "FlowNest <onboarding@resend.dev>",
    to: options.to,
    subject: options.subject,
    html: options.html,
  });
  return { skipped: false };
}
