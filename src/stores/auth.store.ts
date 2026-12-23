
import type { SignInRes } from '@/interfaces/responses/auth.res';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthStoreInterface {
    user: {
        id: string;
        name: string;
        role: 'ADMIN' | 'USER';
    } | null;
    csrftoken: string | null;
    permissions: string[];
    isRemember: boolean;

    createStorage: (value: SignInRes, remember: boolean) => void;
    updateUserData: (value: SignInRes) => void;
    updateCsrfToken: (csrf: string) => void;
    deleteStorage: () => void;
}

const useAuthStore = create<AuthStoreInterface>()(
    persist(
        (set) => ({
            user: null,
            csrftoken: null,
            permissions: [],
            isRemember: false,

            updateUserData: (value) =>
                set({
                    user: value.user,
                    permissions: value.permissions,
                }),

            updateCsrfToken: (value) =>
                set({
                    csrftoken: value,
                }),

            createStorage: (value, remember = false) =>
                set({
                    user: value.user,
                    csrftoken: value.csrf,
                    permissions: value.permissions,
                    isRemember: remember
                }),

            deleteStorage: () =>
                set({
                    user: null,
                    csrftoken: null,
                    permissions: [],
                    isRemember: false
                }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                user: state.user,
                csrftoken: state.csrftoken,
                permissions: state.permissions,
                isRemember: state.isRemember
            }),
        },
    ),
);

export default useAuthStore;
