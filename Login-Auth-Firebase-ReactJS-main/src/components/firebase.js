// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
const firebaseConfig = {
  apiKey: "AIzaSyB8ZkmSvM1s1XbgrBmaXjVZQS-sdBRjhuo",
  authDomain: "login-auth-fbbe6.firebaseapp.com",
  projectId: "login-auth-fbbe6",
  storageBucket: "login-auth-fbbe6.firebasestorage.app",
  messagingSenderId: "186380030117",
  appId: "1:186380030117:web:e9a811ad2d4da7a4693d4c"
};

const app = initializeApp(firebaseConfig);

export const auth=getAuth();
export const db=getFirestore(app);
export default app;