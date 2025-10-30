// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAcovpCLZgxv2sSwID-eGGNFFzPUP2RV0Y",
  authDomain: "netflixgpt-91f30.firebaseapp.com",
  projectId: "netflixgpt-91f30",
  storageBucket: "netflixgpt-91f30.firebasestorage.app",
  messagingSenderId: "384487054987",
  appId: "1:384487054987:web:bd28001574054da98d7e8e",
  measurementId: "G-6BZGY7YNZY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);