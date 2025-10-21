
import { initializeApp } from "firebase/app";
import { getAnalytics } from 'firebase/analytics';
//
import { getAuth } from 'firebase/auth';
// 

const firebaseConfig = {
  apiKey: "AIzaSyDHzzpQ0bG4y38HNrAi_j-3u5dUOVgdoMs",
  authDomain: "fitzz-b02a7.firebaseapp.com",
  projectId: "fitzz-b02a7",
  storageBucket: "fitzz-b02a7.firebasestorage.app",
  messagingSenderId: "468586818964",
  appId: "1:468586818964:web:917e29d835e122727b7381"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

//
export const auth = getAuth(app);
export default app;
//
