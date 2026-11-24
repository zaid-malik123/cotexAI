import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "cotexai-89fd5.firebaseapp.com",
  projectId: "cotexai-89fd5",
  storageBucket: "cotexai-89fd5.firebasestorage.app",
  messagingSenderId: "472151011484",
  appId: "1:472151011484:web:14068f2d7302b76187bd59"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };