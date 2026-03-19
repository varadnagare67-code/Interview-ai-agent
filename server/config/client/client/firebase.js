// Import the functions you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDgQ5__U5_QEu5jWl4UBJgqAMFS3suqV9E", // Firebase console se copy
  authDomain: "ai-agent-e0054.firebaseapp.com",
  projectId: "ai-agent-e0054",
  storageBucket: "ai-agent-e0054.appspot.com",
  messagingSenderId: "671567385004",
  appId: "1:671567385004:web:be162f5157acef0bef6a09",
  measurementId: "G-FNQG6KM7CH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth + Google provider
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();