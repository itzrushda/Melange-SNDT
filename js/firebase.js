import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCfUlPRmzvinToeedCvu9_p1On1AZ59iw",
  authDomain: "melangesndt.firebaseapp.com",
  projectId: "melangesndt",
  storageBucket: "melangesndt.firebasestorage.app",
  messagingSenderId: "414202481963",
  appId: "1:414202481963:web:3666563a5a1633c002896e",
  measurementId: "G-32HSSSB2KT"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);