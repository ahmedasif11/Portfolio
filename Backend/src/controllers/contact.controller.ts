import type { Request, Response } from "express";
import { sendContactEmail } from "../services/email.service";
import { validateContactInput } from "../utils/validate";
import type { ContactRequestBody } from "../types/contact.types";

export async function handleContact(req: Request, res: Response): Promise<void> {
  const validation = validateContactInput(req.body);

  if (!validation.valid) {
    res.status(400).json({
      success: false,
      error: "Validation failed",
      errors: validation.errors,
    });
    return;
  }

  const { name, email, message } = req.body as ContactRequestBody;
  const result = await sendContactEmail({
    name: name.trim(),
    email: email.trim().toLowerCase(),
    message: message.trim(),
  });

  if (!result.success) {
    res.status(500).json({
      success: false,
      error: result.error ?? "Failed to send email",
    });
    return;
  }

  res.status(200).json({ success: true });
}
