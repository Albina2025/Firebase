// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBXCydd3wqArjcK4NMPJoBfI47F8erN9Ew",
  authDomain: "fir-460c1.firebaseapp.com",
  projectId: "fir-460c1",
  storageBucket: "fir-460c1.firebasestorage.app",
  messagingSenderId: "313253868933",
  appId: "1:313253868933:web:bb26d1c233027cbe4240ec"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);