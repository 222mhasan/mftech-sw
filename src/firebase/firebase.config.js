// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV-6ETrCUN6kKbBlzoxqSfRH0YiTkfZg8",
  authDomain: "mftech-sw-89886.firebaseapp.com",
  projectId: "mftech-sw-89886",
  storageBucket: "mftech-sw-89886.firebasestorage.app",
  messagingSenderId: "351663880784",
  appId: "1:351663880784:web:e28085373edcd75dcbef55"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);