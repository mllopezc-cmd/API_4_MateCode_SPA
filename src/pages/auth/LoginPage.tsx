import { useState, type FormEvent } from 'react';

import {
    Link,
    useLocation,
    useNavigate,
} from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';

import './GoogleAuth.css';
import './AuthForms.css';

const PRIVATE_PATHS = new Set([
    '/panel',
    '/tareas',
    '/tareas/pendientes',
    '/tareas/en-progreso',
    '/tareas/completadas',
    '/tareas/vencidas',
    '/perfil',
    '/configuracion',
]);

interface ReturnLocation {
    pathname: string;
    search: string;
    hash: string;
}

function getSafeReturnTo(from: unknown): ReturnLocation {
    const fallback: ReturnLocation = {
        pathname: '/panel',
        search: '',
        hash: '',
    };

    if (typeof from !== 'object' || from === null) {
        return fallback;
    }

    const candidate = from as Record<string, unknown>;
    const { pathname, search, hash } = candidate;

    if (
        typeof pathname !== 'string' ||
        !PRIVATE_PATHS.has(pathname)
    ) {
        return fallback;
    }

    if (
        search !== undefined &&
        (
            typeof search !== 'string' ||
            (search !== '' && !search.startsWith('?'))
        )
    ) {
        return fallback;
    }

    if (
        hash !== undefined &&
        (
            typeof hash !== 'string' ||
            (hash !== '' && !hash.startsWith('#'))
        )
    ) {
        return fallback;
    }

    return {
        pathname,
        search: typeof search === 'string' ? search : '',
        hash: typeof hash === 'string' ? hash : '',
    };
}

export default function LoginPage() {
    const {
        login,
        loginWithGoogle,
        status,
        retryInitialization,
    } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const from = getSafeReturnTo(location.state?.from);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [formError, setFormError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const isInitializationBlocked =
        status === 'loading' || status === 'error';

    async function handleSubmit(
        event: FormEvent<HTMLFormElement>,
    ) {
        event.preventDefault();

        if (isSubmitting || isInitializationBlocked) {
            return;
        }

        setFormError('');
        setIsSubmitting(true);

        try {
            const credential = await login(email, password);

            if (!credential.user.emailVerified) {
                navigate('/verificar-correo', {
                    replace: true,
                    state: {
                        email:
                            credential.user.email ??
                            email.trim(),
                        returnTo: from,
                    },
                });

                return;
            }

            navigate(from, { replace: true });
        } catch (cause) {
            setFormError(
                cause instanceof Error
                    ? cause.message
                    : 'No se pudo iniciar sesión. Inténtalo de nuevo.',
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    async function handleGoogleLogin() {
        if (isSubmitting || isInitializationBlocked) {
            return;
        }

        setFormError('');
        setIsSubmitting(true);

        try {
            const credential = await loginWithGoogle();

            if (!credential.user.emailVerified) {
                navigate('/verificar-correo', {
                    replace: true,
                    state: {
                        email: credential.user.email ?? '',
                        returnTo: from,
                    },
                });

                return;
            }

            navigate(from, { replace: true });
        } catch (cause) {
            setFormError(
                cause instanceof Error
                    ? cause.message
                    : 'No fue posible iniciar sesión con Google.',
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <main className="page-shell auth-page">
            <h1>Iniciar sesión</h1>

            <p className="auth-intro">
                Accede a tu espacio de trabajo de MateCode.
            </p>

            {status === 'error' && (
                <section
                    className="auth-feedback auth-feedback--error"
                    role="alert"
                >
                    <p>
                        No se pudo inicializar la autenticación.
                        Comprueba tu conexión e inténtalo de nuevo.
                    </p>

                    <button
                        type="button"
                        onClick={retryInitialization}
                    >
                        Reintentar conexión
                    </button>
                </section>
            )}

            {status === 'email-unverified' && (
                <section className="auth-feedback">
                    <p role="status">
                        Tu correo todavía no está verificado.
                        Debes completar la verificación antes
                        de acceder a las funciones privadas.
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate('/verificar-correo', {
                                replace: true,
                                state: {
                                    email: email.trim(),
                                    returnTo: from,
                                },
                            })
                        }
                    >
                        Ir a verificar mi correo
                    </button>
                </section>
            )}

            {formError && (
                <p
                    className="auth-feedback auth-feedback--error"
                    role="alert"
                >
                    {formError}
                </p>
            )}

            <form
                className="auth-form"
                onSubmit={handleSubmit}
            >
                <div className="auth-field">
                    <label htmlFor="login-email">
                        Correo electrónico
                    </label>

                    <input
                        id="login-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="tu@correo.com"
                        value={email}
                        onChange={(event) =>
                            setEmail(event.target.value)
                        }
                        required
                        disabled={
                            isSubmitting || isInitializationBlocked
                        }
                    />
                </div>

                <div className="auth-field">
                    <label htmlFor="login-password">
                        Contraseña
                    </label>

                    <input
                        id="login-password"
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        placeholder="Introduce tu contraseña"
                        value={password}
                        onChange={(event) =>
                            setPassword(event.target.value)
                        }
                        required
                        disabled={
                            isSubmitting || isInitializationBlocked
                        }
                    />

                    <p className="auth-field-link">
                        <Link to="/recuperar-contrasena">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </p>
                </div>

                <button
                    className="auth-submit"
                    type="submit"
                    disabled={
                        isSubmitting || isInitializationBlocked
                    }
                >
                    {isSubmitting
                        ? 'Iniciando sesión...'
                        : 'Iniciar sesión'}
                </button>
            </form>

            <div className="google-login-actions">
                <div
                    className="google-login-divider"
                    aria-hidden="true"
                >
                    <span>o continuar con</span>
                </div>

                <button
                    type="button"
                    className="google-auth-button"
                    onClick={() => void handleGoogleLogin()}
                    disabled={
                        isSubmitting || isInitializationBlocked
                    }
                >
                    <span
                        className="google-auth-button__mark"
                        aria-hidden="true"
                    >
                        G
                    </span>

                    {isSubmitting
                        ? 'Procesando acceso...'
                        : 'Continuar con Google'}
                </button>

                <p className="google-login-note">
                    ¿Ya tienes tareas con correo y contraseña?
                    Primero entra con tu contraseña y vincula
                    Google desde Mi perfil para conservar
                    tu historial.
                </p>
            </div>

            <p className="auth-secondary-action">
                ¿No tienes cuenta?{' '}
                <Link to="/crear-cuenta">
                    Crear cuenta
                </Link>
            </p>

            <p className="auth-return">
                <Link to="/">Volver al inicio</Link>
            </p>
        </main>
    );
}
