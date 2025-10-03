declare namespace IAuth {
	export interface AuthUser {
		id: string;
		fullName: string | null;
		email: string;
		imageUrl: string;
	}
	export interface AuthState {
		user: any | null;
		token: string | null;
		isAuthenticated: boolean;
	}
}
