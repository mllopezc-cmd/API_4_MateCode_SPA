import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

import { getServerFirebaseApp } from './_firebaseAdmin.js';
import { buildTaskSummaryEmail } from './_taskEmailContent.js';
import { sendTaskSummaryEmail } from './_gmailEmailSender.js';

type SummaryResponse = {
    ok: boolean;
    message: string;
    simulated?: boolean;
    summary?: {
        total: number;
        pendientes: number;
        enProgreso: number;
        completadas: number;
    };
};

function jsonResponse(status: number, body: SummaryResponse): Response {
    return Response.json(body, {
        status,
        headers: { 'Cache-Control': 'no-store' },
    });
}

export default {
    async fetch(request: Request): Promise<Response> {
        if (request.method !== 'POST') {
            return jsonResponse(405, {
                ok: false,
                message: 'Método no permitido.',
            });
        }

        const authorization = request.headers.get('authorization') ?? '';
        const tokenMatch = /^Bearer ([^\s]+)$/.exec(authorization);

        if (!tokenMatch || tokenMatch[1].length > 8192) {
            return jsonResponse(401, {
                ok: false,
                message: 'Debes iniciar sesión.',
            });
        }

        let app;
        try {
            app = getServerFirebaseApp();
        } catch {
            return jsonResponse(503, {
                ok: false,
                message: 'El servicio de resúmenes no está configurado.',
            });
        }

        const auth = getAuth(app);
        let user;
        let authStep = 'verifyIdToken';

        try {
            const decodedToken = await auth.verifyIdToken(tokenMatch[1], true);
            authStep = 'getUser';
            user = await auth.getUser(decodedToken.uid);
        } catch (error) {
            const errorCode =
                error && typeof error === 'object' && 'code' in error
                    ? String(error.code)
                    : 'unknown';

            console.error('[MateCode Summary Auth]', {
                step: authStep,
                code: errorCode,
            });

            return jsonResponse(401, {
                ok: false,
                message: 'Tu sesión no es válida. Inicia sesión nuevamente.',
            });
        }

        if (user.disabled || !user.emailVerified || !user.email) {
            return jsonResponse(403, {
                ok: false,
                message: 'Debes tener una cuenta activa y el correo verificado.',
            });
        }

        // El remitente se configura solo en el servidor; el destinatario
        // siempre es el correo verificado del usuario autenticado.
        if (
            process.env.EMAIL_DELIVERY_MODE === 'gmail' &&
            (!process.env.GMAIL_SMTP_USER?.trim() ||
                !process.env.GMAIL_SMTP_APP_PASSWORD?.trim())
        ) {
            return jsonResponse(503, {
                ok: false,
                message: 'El servicio de correo no está configurado.',
            });
        }

        const db = getFirestore(app);
        let emailContent: ReturnType<typeof buildTaskSummaryEmail>;

        try {
            const snapshot = await db
                .collection('users')
                .doc(user.uid)
                .collection('tasks')
                .get();

            emailContent = buildTaskSummaryEmail(
                snapshot.docs.map((taskDoc) => taskDoc.data()),
            );
        } catch {
            return jsonResponse(503, {
                ok: false,
                message: 'No fue posible consultar las tareas. Inténtalo más tarde.',
            });
        }

        // Modo seguro predeterminado: no realiza envios reales.
        if (process.env.EMAIL_DELIVERY_MODE !== 'gmail') {
            return jsonResponse(200, {
                ok: true,
                simulated: true,
                message: 'Resumen generado en modo de prueba. No se envió ningún correo.',
                summary: emailContent.summary,
            });
        }

        // Mantener la solicitud bajo demanda y sin limitador propio.
        try {
            const delivery = await sendTaskSummaryEmail(
                user.email,
                emailContent,
            );

            if (delivery.status !== 'accepted') {
                return jsonResponse(503, {
                    ok: false,
                    message: 'El servicio de correo no está habilitado.',
                });
            }

            return jsonResponse(200, {
                ok: true,
                simulated: false,
                message:
                    'Gmail aceptó el envío del resumen. La entrega al destinatario está pendiente de confirmación.',
                summary: emailContent.summary,
            });
        } catch (error) {
            const details =
                error && typeof error === 'object'
                    ? (error as { name?: unknown; code?: unknown; responseCode?: unknown; message?: unknown })
                    : {};

            const knownCodes = [
                'GMAIL_INVALID_RECIPIENT',
                'GMAIL_INVALID_CONTENT',
                'GMAIL_NOT_CONFIGURED',
                'GMAIL_NOT_ACCEPTED',
            ];

            // No registrar credenciales, destinatarios ni mensajes SMTP completos.
            console.error('[MateCode Gmail] Error al enviar resumen', {
                name:
                    typeof details.name === 'string'
                        ? details.name
                        : 'UnknownError',
                code:
                    typeof details.code === 'string'
                        ? details.code
                        : typeof details.message === 'string' &&
                            knownCodes.includes(details.message)
                            ? details.message
                            : undefined,
                responseCode:
                    typeof details.responseCode === 'number'
                        ? details.responseCode
                        : undefined,
            });

            return jsonResponse(502, {
                ok: false,
                message: 'No fue posible procesar el envío del correo. Inténtalo más tarde.',
            });
        }
    },
};
