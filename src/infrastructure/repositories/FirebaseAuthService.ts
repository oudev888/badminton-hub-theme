import type { AuthService } from "@/core/ports/AuthRepository";
import {
	FacebookAuthProvider,
	GoogleAuthProvider,
	createUserWithEmailAndPassword,
	getAuth,
	getIdToken,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
} from "firebase/auth";
import { app } from "../firebase/config";
import apiClient from "../http/apiClient";

const authState: IAuth.AuthState = {
	user: null,
	token: null,
	isAuthenticated: false,
};

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

const verifyTokenWithBackend = async (
	token: string,
): Promise<{ success: boolean; data?: any; error?: string }> => {
	try {
		const response = await apiClient.post(`/auth/verify`, {
			token,
		});

		return {
			success: true,
			data: response.data,
		};
	} catch (error) {
		console.error("Token verification failed:", error);
		return {
			success: false,
			error: error instanceof Error ? error.message : "Unknown error",
		};
	}
};

export class FirebaseAuthService implements AuthService {
	private async verifyToken(token: string): Promise<void> {
		const result = await verifyTokenWithBackend(token);
		if (!result.success) {
			throw new Error(result.error || "Backend verification failed");
		}
	}

	async signIn(email: string, password: string): Promise<any> {
		try {
			const userCredential = await signInWithEmailAndPassword(
				auth,
				email,
				password,
			);
			const token = await userCredential.user.getIdToken();
			await this.verifyToken(token);

			authState.user = userCredential.user;
			authState.token = token;
			authState.isAuthenticated = true;

			return userCredential.user;
		} catch (error) {
			console.error("Sign in error:", error);
			throw error;
		}
	}

	async signUp(email: string, password: string): Promise<any> {
		try {
			const userCredential = await createUserWithEmailAndPassword(
				auth,
				email,
				password,
			);
			const token = await userCredential.user.getIdToken();
			await this.verifyToken(token);

			authState.user = userCredential.user;
			authState.token = token;
			authState.isAuthenticated = true;

			return userCredential.user;
		} catch (error) {
			console.error("Sign up error:", error);
			throw error;
		}
	}

	async signInWithGoogle(): Promise<any> {
		try {
			const result = await signInWithPopup(auth, googleProvider);
			const token = await result.user.getIdToken();
			await this.verifyToken(token);

			authState.user = result.user;
			authState.token = token;
			authState.isAuthenticated = true;

			return result.user;
		} catch (error) {
			console.error("Google sign in error:", error);
			throw error;
		}
	}

	async signInWithFacebook(): Promise<any> {
		try {
			const result = await signInWithPopup(auth, facebookProvider);
			const token = await result.user.getIdToken();
			await this.verifyToken(token);

			authState.user = result.user;
			authState.token = token;
			authState.isAuthenticated = true;

			return result.user;
		} catch (error) {
			console.error("Facebook sign in error:", error);
			throw error;
		}
	}

	async signOut(): Promise<void> {
		try {
			await signOut(auth);
			authState.user = null;
			authState.token = null;
			authState.isAuthenticated = false;
		} catch (error) {
			console.error("Sign out error:", error);
			throw error;
		}
	}

	getCurrentUser(): any | null {
		return authState.user;
	}

	isAuthenticated(): boolean {
		return authState.isAuthenticated;
	}

	getToken(): string | null {
		return authState.token;
	}

	async refreshToken(): Promise<string | null> {
		if (!authState.user) return null;
		try {
			const token = await authState.user.getIdToken(true);
			authState.token = token;
			return token;
		} catch (error) {
			console.error("Token refresh failed:", error);
			return null;
		}
	}
}
