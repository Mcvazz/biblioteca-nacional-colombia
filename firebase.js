
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBMT3UAYPB-07tvRGX97JhvK9gu7RrO49I",
  authDomain: "biblioteca-nacional-colombia.firebaseapp.com",
  projectId: "biblioteca-nacional-colombia",
  storageBucket: "biblioteca-nacional-colombia.firebasestorage.app",
  messagingSenderId: "42851002858",
  appId: "1:42851002858:web:46893ad524974b19082a93",
  measurementId: "G-GSDG1C4B4Z"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
