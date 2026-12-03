import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { linkGoogleAccount } from '../../services/authService';

import '../auth/GoogleAuth.css';

interface GoogleAccountLinkProps {
    disabled: boolean;
}

export default function GoogleAccountLink({
    disabled,
}: GoogleAccountLinkProps) {
    const { user, status, refreshUser } = useAuth();

    const [isLinking, setIsLinking] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');

    if (status !== 'authenticated' || !user?.emailVerified) {
        return null;
    }

    const alreadyLinked = Boolean(
        user.providerData?.some(
            (provider) => provider.providerId === 'google.com',
        ),
    );

    async function handleLinkGoogle() {
        if (!user || disabled || isLinking || alreadyLinked) {
            return;
        }

        const uid = user.uid;

        setIsLinking(true);
        setSuccess('');
        setError('');

        try {
            const credential = await linkGoogleAccount();

            if (credential.user.uid !== uid) {
                throw new Error(
                    'La vinculación no conservó el usuario original.',
                );
            }

            await refreshUser();

            setSuccess(
                'Google quedó vinculado a tu cuenta sin cambiar tu UID.',
            );
        } catch (cause) {
            setError(
                cause instanceof Error
                    ? cause.message
                    : 'No se pudo vincular Google. Inténtalo de nuevo.',
            );
        } finally {
            setIsLinking(false);
        }
    }

    return (
        <div className="profile-google-connection">
            <h3>Acceso con Google</h3>

            {alreadyLinked ? (
                <p
                    className="profile-message is-success"
                    role="status"
                >
                    Google ya está vinculado. Puedes iniciar
                    sesión con Google y conservarás tus tareas
                    actuales.
                </p>
            ) : (
                <>
                    <p>
                        Vincula la cuenta de Google que utiliza
                        el mismo correo asociado a MateCode.
                        Conservarás el mismo UID, tu perfil
                        y todas tus tareas.
                    </p>

                    <button
                        type="button"
                        className="google-auth-button"
                        onClick={() => void handleLinkGoogle()}
                        disabled={disabled || isLinking}
                    >
                        <span
                            className="google-auth-button__mark"
                            aria-hidden="true"
                        >
                            G
                        </span>

                        {isLinking
                            ? 'Vinculando Google...'
                            : 'Vincular con Google'}
                    </button>
                </>
            )}

            {error && (
                <p
                    className="profile-message is-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {success && (
                <p
                    className="profile-message is-success"
                    role="status"
                >
                    {success}
                </p>
            )}
        </div>
    );
}
