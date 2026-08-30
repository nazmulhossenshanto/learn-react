// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBERWS-tIVO_fUD5aW6JR9MhXmOdr74XXM",
  authDomain: "learn-react-d7bfb.firebaseapp.com",
  projectId: "learn-react-d7bfb",
  storageBucket: "learn-react-d7bfb.firebasestorage.app",
  messagingSenderId: "687993614158",
  appId: "1:687993614158:web:2a12b84492d7877161f81f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)