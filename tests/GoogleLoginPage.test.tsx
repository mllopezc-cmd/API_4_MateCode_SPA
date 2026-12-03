import {
    fireEvent,
    render,
    screen,
} from '@testing-library/react';
import {
    MemoryRouter,
    Route,
    Routes,
} from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    login: vi.fn(),
    loginWithGoogle: vi.fn(),
    retryInitialization: vi.fn(),
    status: 'unauthenticated',
}));

vi.mock('../src/context/AuthContext', () => ({
    useAuth: () => ({
        login: mocks.login,
        loginWithGoogle: mocks.loginWithGoogle,
        retryInitialization: mocks.retryInitialization,
        status: mocks.status,
    }),
}));

import LoginPage from '../src/pages/auth/LoginPage';

function renderLogin() {
    return render(
        <MemoryRouter initialEntries={['/iniciar-sesion']}>
            <Routes>
                <Route path="/iniciar-sesion" element={<LoginPage />} />
                <Route path="/panel" element={<p>Panel autenticado</p>} />
            </Routes>
        </MemoryRouter>,
    );
}

describe('Inicio de sesión mediante Google', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.status = 'unauthenticated';
        mocks.loginWithGoogle.mockResolvedValue({
            user: {
                uid: 'uid-original',
                email: 'test@gmail.com',
                emailVerified: true,
            },
        });
    });

    it('ofrece el botón junto al formulario tradicional', () => {
        renderLogin();

        expect(screen.getByRole('button', {
            name: 'Continuar con Google',
        })).toBeInTheDocument();
        expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
    });

    it('entra al panel cuando Google autentica al usuario', async () => {
        renderLogin();

        fireEvent.click(screen.getByRole('button', {
            name: 'Continuar con Google',
        }));

        expect(await screen.findByText('Panel autenticado'))
            .toBeInTheDocument();
        expect(mocks.loginWithGoogle).toHaveBeenCalledTimes(1);
        expect(mocks.login).not.toHaveBeenCalled();
    });

    it('muestra el error sin navegar cuando se cancela Google', async () => {
        mocks.loginWithGoogle.mockRejectedValue(
            new Error('Se canceló el acceso con Google.'),
        );
        renderLogin();

        fireEvent.click(screen.getByRole('button', {
            name: 'Continuar con Google',
        }));

        expect(await screen.findByRole('alert'))
            .toHaveTextContent('Se canceló el acceso con Google.');
        expect(screen.queryByText('Panel autenticado'))
            .not.toBeInTheDocument();
    });
});
