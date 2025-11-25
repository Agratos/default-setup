/* eslint-disable @typescript-eslint/no-explicit-any */
import { Navigate } from 'react-router-dom';

import { routes } from '@/shared/config/routes';

import HomePage from '@/pages/home';

import App from '@/app/App';

import ProtectedRoute from '../protected-route';

const routeElements = {
	home: <HomePage />,
} as const;

const protectedChildren = (Object.keys(routeElements) as (keyof typeof routeElements)[]).flatMap((key) => {
	const base = { path: routes[key].path, element: routeElements[key] };
	const children =
		(routes[key] as any).children?.map((p: string) => ({
			path: p,
			element: routeElements[key],
		})) ?? [];
	return [base, ...children];
});

const appRoutes = [
	{
		path: '/',
		element: (
			<ProtectedRoute>
				<App />
			</ProtectedRoute>
		),
		children: [
			{
				index: true,
				element: <Navigate to={routes.home.path} replace />,
			},
			...protectedChildren,
		],
	},
];

export default appRoutes;
