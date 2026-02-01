// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDA6THxQy45cYk7ayXN2so33T5fj7z1m7I",
  authDomain: "sample-pwa-app-a7aa7.firebaseapp.com",
  projectId: "sample-pwa-app-a7aa7",
  storageBucket: "sample-pwa-app-a7aa7.firebasestorage.app",
  messagingSenderId: "954014370278",
  appId: "1:954014370278:web:a07390f2fd26ad11d16e27",
  measurementId: "G-VNGWZ1KWG7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);