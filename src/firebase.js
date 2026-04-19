// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBiHUHhoVg2CsbNQ5l9ThLO2qHKxSpNyzo",
  authDomain: "proy-20d1c.firebaseapp.com",
  projectId: "proy-20d1c",
  storageBucket: "proy-20d1c.appspot.com", // 🔥 IMPORTANTE
  messagingSenderId: "516709960850",
  appId: "1:516709960850:web:bd8425d70abf8b5386aa4b"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);