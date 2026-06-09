
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "prepedge-cc092.firebaseapp.com",

  projectId: "prepedge-cc092",

  storageBucket: "prepedge-cc092.firebasestorage.app",

  messagingSenderId: "223679031572",

  appId: "1:223679031572:web:cbda6646b70db518f8ba01"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export { auth, provider }