import { Resend } from "resend";
import { config } from "../config";
import { getContactEmailHtml } from "../templates/contactEmail.template";
import type { ContactRequestBody } from "../types/contact.types";

const resend = new Resend(config.resend.apiKey);

export interface SendContactEmailResult {
  success: boolean;
  error?: string;
}

export async function sendContactEmail(data: ContactRequestBody): Promise<SendContactEmailResult> {
  try {
    const { data: result, error } = await resend.emails.send({
      from: `${config.resend.fromName} <${config.resend.fromEmail}>`,
      to: [config.resend.toEmail],
      subject: "New Portfolio Inquiry",
      html: getContactEmailHtml(data),
    });

    if (error) {
      return { success: false, error: error.message };
    }

    if (!result?.id) {
      return { success: false, error: "Failed to send email" };
    }

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return { success: false, error: message };
  }
}
