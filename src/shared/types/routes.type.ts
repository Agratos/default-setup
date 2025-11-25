export type TabRoute = {
	path: string;
	title: string;
	showInTabs: true;
	children?: readonly string[];
};

export type SimpleRoute = {
	path: string;
};
