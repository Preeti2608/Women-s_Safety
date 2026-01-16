import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAa0IiEUzh7u0sdGTOv-o-1rDEiKVRdy1I",
  authDomain: "women-s-safety-website-52a58.firebaseapp.com",
  projectId: "women-s-safety-website-52a58",
  storageBucket: "women-s-safety-website-52a58.firebasestorage.app",
  messagingSenderId: "548931887506",
  appId: "1:548931887506:web:5dd50265a9238851ca614b"
};

// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration


// // Initialize Firebase
// const app = initializeApp(firebaseConfig);

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
