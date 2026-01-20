import emailjs from "@emailjs/browser";

export interface EmailData {
  from_name: string;
  from_email: string;
  message: string;
}

/**
 * Send email using EmailJS
 * @param data Email form data
 * @returns Promise that resolves when email is sent
 */
export async function sendEmail(data: EmailData): Promise<void> {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      "EmailJS configuration is missing. Please set NEXT_PUBLIC_EMAILJS_SERVICE_ID, NEXT_PUBLIC_EMAILJS_TEMPLATE_ID, and NEXT_PUBLIC_EMAILJS_PUBLIC_KEY in your .env.local file."
    );
  }

  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: data.from_name,
        from_email: data.from_email,
        message: data.message,
      },
      publicKey
    );

    if (response.status !== 200) {
      throw new Error(`EmailJS returned status ${response.status}`);
    }
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to send email: ${error.message}`);
    }
    throw new Error("Failed to send email: Unknown error");
  }
}
