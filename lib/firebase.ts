// lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyASrDriApfA77ZbTzIWE_U29TPGhDSxLEM",
  authDomain: "chat-tecnico-app.firebaseapp.com",
  projectId: "chat-tecnico-app",
  storageBucket: "chat-tecnico-app.firebasestorage.app",
  messagingSenderId: "820834908561",
  appId: "1:820834908561:web:1c1b80afcb3838e8c68230"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);