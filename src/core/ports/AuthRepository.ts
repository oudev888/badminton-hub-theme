export interface AuthService {
	signIn(email: string, password: string): Promise<any>;
	signUp(email: string, password: string): Promise<any>;
	signInWithGoogle(): Promise<any>;
	signInWithFacebook(): Promise<any>;
	signOut(): Promise<void>;
	getCurrentUser(): any | null;
	isAuthenticated(): boolean;
	getToken(): string | null;
	refreshToken(): Promise<string | null>;
}
