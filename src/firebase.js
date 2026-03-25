// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBczP6_Z1X438ARbWsrTfIObaYDXT2hF1c",
  authDomain: "micro-learning-quiz-48772.firebaseapp.com",
  projectId: "micro-learning-quiz-48772",
  storageBucket: "micro-learning-quiz-48772.firebasestorage.app",
  messagingSenderId: "161029889963",
  appId: "1:161029889963:web:68136fec050201633e3cee"
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app); 
export const db = getFirestore(app);

export default app;