// @vitest-environment node

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    createTransport: vi.fn(),
    sendMail: vi.fn(),
    close: vi.fn(),
}));

vi.mock('nodemailer', () => ({
    default: { createTransport: mocks.createTransport },
}));

import { sendTaskSummaryEmail } from '../api/_gmailEmailSender';

const content = {
    subject: 'MateCode | Resumen de tus tareas',
    html: '<p>Resumen</p>',
    text: 'Resumen',
};

describe('Envío seguro mediante Gmail SMTP', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.stubEnv('EMAIL_DELIVERY_MODE', 'gmail');
        vi.stubEnv('GMAIL_SMTP_USER', 'matecode@gmail.com');
        vi.stubEnv('GMAIL_SMTP_APP_PASSWORD', 'contrasena-de-prueba');

        mocks.createTransport.mockReturnValue({
            sendMail: mocks.sendMail,
            close: mocks.close,
        });

        mocks.sendMail.mockResolvedValue({
            accepted: ['usuario@example.com'],
            rejected: [],
            messageId: 'gmail-test-message-id',
        });
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('no envía nada si el modo Gmail no está habilitado', async () => {
        vi.stubEnv('EMAIL_DELIVERY_MODE', 'disabled');

        const result = await sendTaskSummaryEmail(
            'usuario@example.com',
            content,
        );

        expect(result.status).toBe('simulated');
        expect(mocks.createTransport).not.toHaveBeenCalled();
    });

    it('exige credenciales SMTP válidas', async () => {
        vi.stubEnv('GMAIL_SMTP_APP_PASSWORD', '');

        await expect(
            sendTaskSummaryEmail('usuario@example.com', content),
        ).rejects.toThrow('GMAIL_NOT_CONFIGURED');

        expect(mocks.createTransport).not.toHaveBeenCalled();
    });

    it('impide usar un remitente distinto de Gmail', async () => {
        vi.stubEnv('GMAIL_SMTP_USER', 'remitente@hotmail.com');

        await expect(
            sendTaskSummaryEmail('usuario@example.com', content),
        ).rejects.toThrow('GMAIL_NOT_CONFIGURED');

        expect(mocks.createTransport).not.toHaveBeenCalled();
    });

    it('rechaza destinatarios inválidos antes de conectar', async () => {
        await expect(
            sendTaskSummaryEmail('destinatario-invalido', content),
        ).rejects.toThrow('GMAIL_INVALID_RECIPIENT');

        expect(mocks.createTransport).not.toHaveBeenCalled();
    });

    it('rechaza contenido incompleto antes de conectar', async () => {
        await expect(
            sendTaskSummaryEmail('usuario@example.com', {
                ...content,
                text: '',
            }),
        ).rejects.toThrow('GMAIL_INVALID_CONTENT');
    });

    it('entrega el mensaje al relevo Gmail y cierra la conexión', async () => {
        const result = await sendTaskSummaryEmail(
            'usuario@example.com',
            content,
        );

        expect(mocks.createTransport).toHaveBeenCalledWith(
            expect.objectContaining({
                host: 'smtp.gmail.com',
                port: 465,
                secure: true,
                auth: {
                    user: 'matecode@gmail.com',
                    pass: 'contrasena-de-prueba',
                },
            }),
        );

        expect(mocks.sendMail).toHaveBeenCalledWith(
            expect.objectContaining({
                from: {
                    name: 'MateCode',
                    address: 'matecode@gmail.com',
                },
                to: 'usuario@example.com',
                subject: content.subject,
                disableFileAccess: true,
                disableUrlAccess: true,
            }),
        );

        expect(result).toEqual({
            status: 'accepted',
            messageId: 'gmail-test-message-id',
        });
        expect(mocks.close).toHaveBeenCalledTimes(1);
    });

    it('no informa éxito si el servidor rechaza el destinatario', async () => {
        mocks.sendMail.mockResolvedValue({
            accepted: [],
            rejected: ['usuario@example.com'],
            messageId: 'rechazado',
        });

        await expect(
            sendTaskSummaryEmail('usuario@example.com', content),
        ).rejects.toThrow('GMAIL_NOT_ACCEPTED');

        expect(mocks.close).toHaveBeenCalledTimes(1);
    });

    it('propaga el error SMTP y cierra el transporte', async () => {
        mocks.sendMail.mockRejectedValue(new Error('Fallo de red SMTP'));

        await expect(
            sendTaskSummaryEmail('usuario@example.com', content),
        ).rejects.toThrow('Fallo de red SMTP');

        expect(mocks.close).toHaveBeenCalledTimes(1);
    });
});
