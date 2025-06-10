// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCNZwNMr-BtARmDMXpHnIGl0e1wCj2ORWM",
  authDomain: "kalaswati-01.firebaseapp.com",
  projectId: "kalaswati-01",
  storageBucket: "kalaswati-01.firebasestorage.app",
  messagingSenderId: "552084060842",
  appId: "1:552084060842:web:bde5da521b4884e7686ed3",
  measurementId: "G-YY2LTBXSES",
};

// Initialize Firebase
export const firebaseApp = initializeApp(firebaseConfig);
export const auth = getAuth(firebaseApp);
