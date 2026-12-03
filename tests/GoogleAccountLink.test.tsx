import {
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    user: {
        uid: 'uid-original',
        email: 'test@gmail.com',
        emailVerified: true,
        providerData: [{ providerId: 'password', email: 'test@gmail.com' }],
    },
    refreshUser: vi.fn(),
    linkGoogleAccount: vi.fn(),
}));

vi.mock('../src/context/AuthContext', () => ({
    useAuth: () => ({
        status: 'authenticated',
        user: mocks.user,
        refreshUser: mocks.refreshUser,
    }),
}));

vi.mock('../src/services/authService', () => ({
    linkGoogleAccount: mocks.linkGoogleAccount,
}));

import GoogleAccountLink from '../src/pages/profile/GoogleAccountLink';

describe('Vinculación de Google en Mi perfil', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.user.providerData = [
            { providerId: 'password', email: 'test@gmail.com' },
        ];
        mocks.refreshUser.mockResolvedValue(undefined);
        mocks.linkGoogleAccount.mockResolvedValue({
            user: { uid: 'uid-original' },
        });
    });

    it('muestra un botón de vinculación sin borrar la sesión', () => {
        render(<GoogleAccountLink disabled={false} />);
        expect(screen.getByRole('button', {
            name: 'Vincular con Google',
        })).toBeInTheDocument();
        expect(screen.getByText(/Conservarás el mismo UID/))
            .toBeInTheDocument();
    });

    it('actualiza el perfil al confirmar que el UID es el mismo', async () => {
        render(<GoogleAccountLink disabled={false} />);

        fireEvent.click(screen.getByRole('button', {
            name: 'Vincular con Google',
        }));

        await waitFor(() => {
            expect(mocks.linkGoogleAccount).toHaveBeenCalledTimes(1);
            expect(mocks.refreshUser).toHaveBeenCalledTimes(1);
        });
        expect(await screen.findByText(/sin cambiar tu UID/))
            .toBeInTheDocument();
    });

    it('bloquea el flujo si un resultado no conserva el UID', async () => {
        mocks.linkGoogleAccount.mockResolvedValue({
            user: { uid: 'otro-uid' },
        });
        render(<GoogleAccountLink disabled={false} />);

        fireEvent.click(screen.getByRole('button', {
            name: 'Vincular con Google',
        }));

        expect(await screen.findByRole('alert'))
            .toHaveTextContent('no conservó el usuario original');
        expect(mocks.refreshUser).not.toHaveBeenCalled();
    });
});
