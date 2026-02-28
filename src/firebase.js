// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAzI0Z0WBv-YrQ1PiG58j28HWsko78KHAc",
  authDomain: "travel-app-847e4.firebaseapp.com",
  projectId: "travel-app-847e4",
  databaseURL: "https://travel-app-847e4-default-rtdb.firebaseio.com",
  storageBucket: "travel-app-847e4.firebasestorage.app",
  messagingSenderId: "1078101026170",
  appId: "1:1078101026170:web:08f3e077f789863ccde2c3",
  measurementId: "G-B0EDY4H0J7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, analytics, db, auth };
