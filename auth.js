// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";

// CONFIG FIREBASE
const firebaseConfig = {
    apiKey: "AIzaSyAK4MBmZY60hDssYKX21YY8u3yaKZMhhjI",
    authDomain: "login-system-fc644.firebaseapp.com",
    projectId: "login-system-fc644",
    storageBucket: "login-system-fc644.firebasestorage.app",
    messagingSenderId: "342702354058",
    appId: "1:342702354058:web:53e512a81229779df28773",
    measurementId: "G-NRG9YXJNB7"
  };

// Init Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// LOGIN
window.login = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login berhasil");
      window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
};

// REGISTER
window.register = function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Register berhasil");
      window.location.href = "dashboard.html";
    })
    .catch(err => alert(err.message));
};

// LOGOUT
window.logout = function () {
    signOut(auth)
      .then(() => {
        window.location.href = "login.html";
      })
      .catch(err => {
        alert(err.message);
      });
  };