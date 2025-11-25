import type { SimpleRoute, TabRoute } from '../types/routes.type';

type Routes = {
	home: TabRoute;

	login: SimpleRoute;
	notAllowed: SimpleRoute;
	notFound: SimpleRoute;
};

export const routes: Routes = {
	home: {
		path: '/home',
		title: 'home',
		showInTabs: true,
		children: ['/home', '/home/:id'],
	},

	login: { path: '/login' },
	notAllowed: { path: '/not-allowed' },
	notFound: { path: '*' },
};

export type RouteKey = keyof Routes;
