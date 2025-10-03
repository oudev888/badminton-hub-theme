import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
const firebaseConfig = {
	apiKey: "AIzaSyCl6xpHZnhO4AkHdQcG1vYmInCELXsS2tE",
	authDomain: "badminton-hub-651d7.firebaseapp.com",
	projectId: "badminton-hub-651d7",
	storageBucket: "badminton-hub-651d7.firebasestorage.app",
	messagingSenderId: "507337762027",
	appId: "1:507337762027:web:2fdf3e1fe4b8b94279caae",
	measurementId: "G-EGHG8LZNBJ",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
