import emailjs from "@emailjs/browser";

// ─── EmailJS Configuration ────────────────────────────────────────────────────
// To activate email sending:
//  1. Sign up free at https://www.emailjs.com
//  2. Add an Email Service (Gmail / SMTP) and set "To Email" → info@orientstar.lk
//  3. Create four Email Templates (one per form) using the variable names below
//  4. Replace the placeholder strings below with your real IDs
// ─────────────────────────────────────────────────────────────────────────────

export const EMAILJS_CONFIG = {
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",       // Account → API Keys → Public Key
  serviceId: "YOUR_SERVICE_ID",               // Email Services → Service ID
  templates: {
    contact:    "template_contact",           // Template ID for Contact / Quote form
    dealer:     "template_dealer",            // Template ID for Dealer Application form
    career:     "template_career",            // Template ID for Job Application form
    newsletter: "template_newsletter",        // Template ID for Newsletter signup
  },
};

// Initialise once (safe to call multiple times)
emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });

// ─── Generic send helper ──────────────────────────────────────────────────────
export async function sendEmail(
  templateKey: keyof typeof EMAILJS_CONFIG.templates,
  templateParams: Record<string, string>
) {
  return emailjs.send(
    EMAILJS_CONFIG.serviceId,
    EMAILJS_CONFIG.templates[templateKey],
    {
      to_email: "info@orientstar.lk",
      ...templateParams,
    }
  );
}
