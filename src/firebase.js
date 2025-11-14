// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAWGTIRiEAPRJcbsocFPE5jS-ypz844EMs",
  authDomain: "portfolio-5cca7.firebaseapp.com",
  projectId: "portfolio-5cca7",
  storageBucket: "portfolio-5cca7.firebasestorage.app",
  messagingSenderId: "810577301639",
  appId: "1:810577301639:web:d42c8a1e78558ac1952822",
  measurementId: "G-Q0D4Q60NQE"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore and Storage
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
