import axios from "axios";
import {
	FacebookAuthProvider,
	GoogleAuthProvider,
	createUserWithEmailAndPassword,
	getAuth,
	getIdToken,
	getRedirectResult,
	signInWithEmailAndPassword,
	signInWithPopup,
	signOut,
} from "firebase/auth";
import { app } from "./config";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();

// API configuration
const API_BASE_URL = "http://localhost:8080";

interface AuthResponse {
	success: boolean;
	data?: any;
	error?: string;
}

// Store user data and token
interface AuthState {
	user: any | null;
	token: string | null;
	isAuthenticated: boolean;
}

const authState: AuthState = {
	user: null,
	token: null,
	isAuthenticated: false,
};

// Function to verify token with backend
const verifyTokenWithBackend = async (token: string): Promise<AuthResponse> => {
	try {
		const response = await axios.post(`${API_BASE_URL}/auth/verify`, {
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

export const authService = {
	signIn: async (email: string, password: string) => {
		try {
			const userCredential = await signInWithEmailAndPassword(
				auth,
				email,
				password,
			);
			const token = await userCredential.user.getIdToken();

			// Verify token with backend
			const backendResult = await verifyTokenWithBackend(token);
			if (backendResult.success) {
				authState.user = userCredential.user;
				authState.token = token;
				authState.isAuthenticated = true;
				return userCredential.user;
			}
			throw new Error(backendResult.error || "Backend verification failed");
		} catch (error) {
			console.error("Sign in error:", error);
			throw error;
		}
	},

	signUp: async (email: string, password: string) => {
		try {
			const userCredential = await createUserWithEmailAndPassword(
				auth,
				email,
				password,
			);
			const token = await userCredential.user.getIdToken();

			// Verify token with backend
			const backendResult = await verifyTokenWithBackend(token);
			if (backendResult.success) {
				authState.user = userCredential.user;
				authState.token = token;
				authState.isAuthenticated = true;
				return userCredential.user;
			}
			throw new Error(backendResult.error || "Backend verification failed");
		} catch (error) {
			console.error("Sign up error:", error);
			throw error;
		}
	},

	signInWithGoogle: async () => {
		try {
			const result = await signInWithPopup(auth, googleProvider);
			const token = await result.user.getIdToken();

			// Verify token with backend
			const backendResult = await verifyTokenWithBackend(token);
			if (backendResult.success) {
				authState.user = result.user;
				authState.token = token;
				authState.isAuthenticated = true;
				return result.user;
			}
			throw new Error(backendResult.error || "Backend verification failed");
		} catch (error) {
			console.error("Google sign in error:", error);
			throw error;
		}
	},

	signInWithFacebook: async () => {
		try {
			const result = await signInWithPopup(auth, facebookProvider);
			const token = await result.user.getIdToken();

			// Verify token with backend
			const backendResult = await verifyTokenWithBackend(token);
			if (backendResult.success) {
				authState.user = result.user;
				authState.token = token;
				authState.isAuthenticated = true;
				return result.user;
			}
			throw new Error(backendResult.error || "Backend verification failed");
		} catch (error) {
			console.error("Facebook sign in error:", error);
			throw error;
		}
	},

	signOut: async () => {
		try {
			await signOut(auth);
			authState.user = null;
			authState.token = null;
			authState.isAuthenticated = false;
		} catch (error) {
			console.error("Sign out error:", error);
			throw error;
		}
	},

	getCurrentUser: () => authState.user,

	isAuthenticated: () => authState.isAuthenticated,

	getToken: () => authState.token,

	// Function to refresh token
	refreshToken: async () => {
		if (!authState.user) return null;
		try {
			const token = await authState.user.getIdToken(true);
			authState.token = token;
			return token;
		} catch (error) {
			console.error("Token refresh failed:", error);
			return null;
		}
	},
};

export default authService;
