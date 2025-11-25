import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAuthStore, useToken } from '@/entities/auth';

type Props = { children?: React.ReactNode };

export default function ProtectedRoute({ children }: Props) {
	const hydrated = useAuthStore((s) => s.hasHydrated);
	const token = useToken();
	const location = useLocation();

	if (!hydrated) return null;

	if (!token) {
		return <Navigate to='/login' replace state={{ from: location }} />;
	}

	return children ?? <Outlet />;
}
