/* eslint-disable @typescript-eslint/no-explicit-any */
import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuthStore, useToken } from '@/entities/auth';

type Props = { children?: React.ReactNode };

export default function PublicRoute({ children }: Props) {
	const hydrated = useAuthStore((s) => s.hasHydrated);
	const token = useToken();
	const location = useLocation();
	const from = (location.state as any)?.from?.pathname ?? '/';

	if (!hydrated) return null;

	if (token) {
		return <Navigate to={from} replace />;
	}
	return children ?? <Outlet />;
}
