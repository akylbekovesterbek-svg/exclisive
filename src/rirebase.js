// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCkwlWjck7yPWd2sArDYO6sSpGISldIHFg",
  authDomain: "register.firebaseapp.com",
  projectId: "register",
  storageBucket: "register.firebasestorage.app",
  messagingSenderId: "712824192575",
  appId: "1:712824192575:web:d4579617c8252480b8428a",
  measurementId: "G-85B2N78P0G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);