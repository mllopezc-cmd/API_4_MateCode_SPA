import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { User, UserCredential } from 'firebase/auth';

const mocks = vi.hoisted(() => {
    const auth = { currentUser: null as unknown };

    return {
        auth,
        getAuth: vi.fn(() => auth),
        getFirebaseApp: vi.fn(() => ({ name: '[DEFAULT]' })),
        setCustomParameters: vi.fn(),
        GoogleAuthProvider: vi.fn(),
        signInWithPopup: vi.fn(),
        linkWithPopup: vi.fn(),
        unlink: vi.fn(),
    };
});

vi.mock('firebase/auth', () => ({
    getAuth: mocks.getAuth,
    GoogleAuthProvider: mocks.GoogleAuthProvider,
    signInWithPopup: mocks.signInWithPopup,
    linkWithPopup: mocks.linkWithPopup,
    unlink: mocks.unlink,
}));

vi.mock('../src/lib/firebase', () => ({
    getFirebaseApp: mocks.getFirebaseApp,
}));

import {
    linkGoogleAccount,
    loginWithGoogle,
} from '../src/services/authService';

const passwordUser = {
    uid: 'uid-original',
    email: 'test@gmail.com',
    emailVerified: true,
    providerData: [{ providerId: 'password', email: 'test@gmail.com' }],
} as User;

const linkedUser = {
    ...passwordUser,
    providerData: [
        { providerId: 'password', email: 'test@gmail.com' },
        { providerId: 'google.com', email: 'test@gmail.com' },
    ],
} as User;

function credential(user: User): UserCredential {
    return { user } as UserCredential;
}

describe('Acceso y vinculación segura con Google', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mocks.auth.currentUser = null;

        mocks.GoogleAuthProvider.mockImplementation(function Provider() {
            return { setCustomParameters: mocks.setCustomParameters };
        });

        mocks.signInWithPopup.mockResolvedValue(credential(linkedUser));
        mocks.linkWithPopup.mockResolvedValue(credential(linkedUser));
        mocks.unlink.mockResolvedValue(passwordUser);
    });

    it('inicia sesión con Google usando Firebase Authentication', async () => {
        const result = await loginWithGoogle();

        expect(result.user.uid).toBe('uid-original');
        expect(mocks.signInWithPopup).toHaveBeenCalledTimes(1);
        expect(mocks.signInWithPopup.mock.calls[0][0]).toBe(mocks.auth);
        expect(mocks.setCustomParameters).toHaveBeenCalledWith({
            prompt: 'select_account',
        });
    });

    it('traduce la cancelación de la ventana emergente', async () => {
        mocks.signInWithPopup.mockRejectedValue({
            code: 'auth/popup-closed-by-user',
        });

        await expect(loginWithGoogle()).rejects.toMatchObject({
            code: 'auth/popup-closed-by-user',
            message: 'Se canceló el acceso con Google.',
        });
    });

    it('orienta a vincular una cuenta existente con otro proveedor', async () => {
        mocks.signInWithPopup.mockRejectedValue({
            code: 'auth/account-exists-with-different-credential',
        });

        await expect(loginWithGoogle()).rejects.toThrow(
            'Accede con tu método actual y vincula Google desde Mi perfil.',
        );
    });

    it('conserva el UID al vincular Google a una sesión verificada', async () => {
        mocks.auth.currentUser = passwordUser;

        const result = await linkGoogleAccount();

        expect(result.user.uid).toBe(passwordUser.uid);
        expect(mocks.linkWithPopup.mock.calls[0][0]).toBe(passwordUser);
        expect(mocks.setCustomParameters).toHaveBeenCalledWith({
            prompt: 'select_account',
            login_hint: 'test@gmail.com',
        });
        expect(mocks.unlink).not.toHaveBeenCalled();
    });

    it('no permite vincular Google cuando no hay sesión', async () => {
        await expect(linkGoogleAccount()).rejects.toMatchObject({
            code: 'auth/user-not-authenticated',
        });
        expect(mocks.linkWithPopup).not.toHaveBeenCalled();
    });

    it('no vincula nuevamente el proveedor que ya existe', async () => {
        mocks.auth.currentUser = linkedUser;

        await expect(linkGoogleAccount()).rejects.toMatchObject({
            code: 'auth/provider-already-linked',
        });
        expect(mocks.linkWithPopup).not.toHaveBeenCalled();
    });

    it('revierte una cuenta Google que tiene otro correo', async () => {
        mocks.auth.currentUser = passwordUser;
        const wrongGoogle = {
            ...linkedUser,
            providerData: [
                { providerId: 'password', email: 'test@gmail.com' },
                { providerId: 'google.com', email: 'otra@gmail.com' },
            ],
        } as User;
        mocks.linkWithPopup.mockResolvedValue(credential(wrongGoogle));

        await expect(linkGoogleAccount()).rejects.toMatchObject({
            code: 'auth/google-email-mismatch',
        });
        expect(mocks.unlink).toHaveBeenCalledWith(wrongGoogle, 'google.com');
    });

    it('rechaza cuentas Google vinculadas a otro usuario', async () => {
        mocks.auth.currentUser = passwordUser;
        mocks.linkWithPopup.mockRejectedValue({
            code: 'auth/credential-already-in-use',
        });

        await expect(linkGoogleAccount()).rejects.toMatchObject({
            code: 'auth/credential-already-in-use',
        });
        expect(mocks.unlink).not.toHaveBeenCalled();
    });
});
