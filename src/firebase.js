import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyApELuNf5LBXPvnf5WVDrxeZU3eZi-dbPw",
  authDomain: "pawdiary-f6de2.firebaseapp.com",
  projectId: "pawdiary-f6de2",
  storageBucket: "pawdiary-f6de2.appspot.com",
  messagingSenderId: "812671481577",
  appId: "1:812671481577:web:c8fad853d0b6cc170ea278"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
