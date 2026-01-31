interface ContactEmailParams {
  name: string;
  email: string;
  message: string;
}

export function getContactEmailHtml({ name, email, message }: ContactEmailParams): string {
  const escapedName = escapeHtml(name);
  const escapedEmail = escapeHtml(email);
  const escapedMessage = escapeHtml(message).replace(/\n/g, "<br>");

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Portfolio Inquiry</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background-color: #ffffff; line-height: 1.6; color: #333;">
  <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
    <h1 style="margin: 0 0 24px; font-size: 20px; font-weight: 600;">
      New Portfolio Inquiry
    </h1>
    <p style="margin: 0 0 8px; font-size: 13px; color: #666;"><strong>Name:</strong> ${escapedName}</p>
    <p style="margin: 0 0 8px; font-size: 13px; color: #666;"><strong>Email:</strong> <a href="mailto:${escapedEmail}" style="color: #333;">${escapedEmail}</a></p>
    <p style="margin: 16px 0 0; font-size: 13px; color: #666;"><strong>Message:</strong></p>
    <p style="margin: 8px 0 0; padding: 16px; background: #f5f5f5; border: 1px solid #e0e0e0; font-size: 14px; color: #333; white-space: pre-wrap;">${escapedMessage}</p>
  </div>
</body>
</html>
  `.trim();
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}
