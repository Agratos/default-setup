export type User = {
	user_id: number;
	email: string;
	name: string;
	roles?: string[];
};

export type Session = {
	token: string;
	user: User;
};

export type AuthStore = {
	session: Session | null;
	hasHydrated: boolean;

	setSession: (s: Session) => void;
	clearSession: () => void;
};
