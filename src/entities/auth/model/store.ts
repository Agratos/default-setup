/* eslint-disable @typescript-eslint/no-explicit-any */
import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';

import { createStoreWithDevtool } from '@/shared/lib/zustand/create-stor-with-devtool';

import type { AuthStore } from './types';

const initialAuth: Pick<AuthStore, 'session' | 'hasHydrated'> = {
	session: null,
	hasHydrated: false,
};

export const useAuthStore = create<AuthStore>()(
	createStoreWithDevtool(
		(set) => ({
			...initialAuth,
			setSession: (s) => set({ session: s }, 'auth:setSession'),
			clearSession: () => set({ ...initialAuth }, 'auth:clearSession'),
		}),
		'AuthStore',
		{
			persist: true,
		}
	)
);

const persistApi = (useAuthStore as any).persist;

if (persistApi) {
	// 이미 hydration 끝난 상태면 바로 true
	if (persistApi.hasHydrated?.() === true) {
		useAuthStore.setState({ hasHydrated: true });
	} else {
		// 끝난 시점에 true로 변경
		persistApi.onFinishHydration?.(() => {
			useAuthStore.setState({ hasHydrated: true });
		});
	}
}

// 그 아래에 selector 훅들
export const useSession = () => useAuthStore((s) => s.session);
export const useToken = () => useAuthStore((s) => s.session?.token ?? null);
export const useUser = () => useAuthStore((s) => s.session?.user ?? null);
export const useIsAuthenticated = () => useAuthStore((s) => s.session != null);

export const useAuthActions = () =>
	useAuthStore(
		useShallow((s) => ({
			setSession: s.setSession,
			clearSession: s.clearSession,
		}))
	);
