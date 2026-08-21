import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB0NKKy0iMtmEdvPr6kgmbK9gCEuStCyJI",
    authDomain: "student-attendance-syste-2690e.firebaseapp.com",
    projectId: "student-attendance-syste-2690e",
    storageBucket: "student-attendance-syste-2690e.firebasestorage.app",
    messagingSenderId: "890661534333",
    appId: "1:890661534333:web:dc6129fbc86c2c6dd33cf14"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };