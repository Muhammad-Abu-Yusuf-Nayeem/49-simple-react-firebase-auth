// do not store config on the client side in real world application

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyALI3dizkmiCshf6QoiGs5-LDr0LtbxueU",
  authDomain: "simple-firebase-45618.firebaseapp.com",
  projectId: "simple-firebase-45618",
  storageBucket: "simple-firebase-45618.firebasestorage.app",
  messagingSenderId: "80015415389",
  appId: "1:80015415389:web:75a3fe6cfef2494a8b55b4",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export default  auth;
