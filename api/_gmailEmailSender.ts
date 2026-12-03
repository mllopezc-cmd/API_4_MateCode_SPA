import nodemailer from 'nodemailer';

import type { buildTaskSummaryEmail } from './_taskEmailContent.js';

type TaskEmailContent = Pick<
    ReturnType<typeof buildTaskSummaryEmail>,
    'subject' | 'html' | 'text'
>;

export type EmailDeliveryResult =
    | { status: 'simulated' }
    | { status: 'accepted'; messageId: string | null };

function isValidEmail(email: string): boolean {
    return (
        email.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    );
}

export async function sendTaskSummaryEmail(
    recipientEmail: string,
    content: TaskEmailContent,
): Promise<EmailDeliveryResult> {
    if (!isValidEmail(recipientEmail)) {
        throw new Error('GMAIL_INVALID_RECIPIENT');
    }

    if (
        !content.subject.trim() ||
        !content.html.trim() ||
        !content.text.trim()
    ) {
        throw new Error('GMAIL_INVALID_CONTENT');
    }

    // Sin modo 'gmail', ningun correo sale del servidor.
    if (process.env.EMAIL_DELIVERY_MODE !== 'gmail') {
        return { status: 'simulated' };
    }

    const senderEmail = process.env.GMAIL_SMTP_USER?.trim();
    const appPassword = process.env.GMAIL_SMTP_APP_PASSWORD?.trim();

    if (
        !senderEmail ||
        !isValidEmail(senderEmail) ||
        !senderEmail.toLowerCase().endsWith('@gmail.com') ||
        !appPassword
    ) {
        throw new Error('GMAIL_NOT_CONFIGURED');
    }

    // Cada solicitud usa una conexion propia; no se comparten
    // credenciales ni transportes entre usuarios.
    const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
            user: senderEmail,
            pass: appPassword,
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
    });

    try {
        // sendMail espera la respuesta SMTP antes de responder a MateCode.
        const result = await transporter.sendMail({
            from: { name: 'MateCode', address: senderEmail },
            to: recipientEmail,
            subject: content.subject,
            html: content.html,
            text: content.text,
            disableFileAccess: true,
            disableUrlAccess: true,
        });

        const recipientAccepted = result.accepted.some(
            (address) =>
                address.toLowerCase() === recipientEmail.toLowerCase(),
        );

        if (!recipientAccepted || result.rejected.length > 0) {
            throw new Error('GMAIL_NOT_ACCEPTED');
        }

        return {
            status: 'accepted',
            messageId: result.messageId ?? null,
        };
    } finally {
        transporter.close();
    }
}
