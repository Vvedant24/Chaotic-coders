// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyANvigt_zmS047jI1Ep-1K11if1darZDs4",
  authDomain: "nck-hackathon.firebaseapp.com",
  projectId: "nck-hackathon",
  storageBucket: "nck-hackathon.firebasestorage.app",
  messagingSenderId: "817613099752",
  appId: "1:817613099752:web:09fe8ffb4713bfefa1ef5d",
  measurementId: "G-HKYM0VCJMP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login form submit
document.getElementById("loginForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  if (!email || !password) {
    message.style.color = "red";
    message.innerText = "Please enter email and password";
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);

    message.style.color = "green";
    message.innerText = "Login successful! Redirecting...";

    // Redirect after login
    setTimeout(() => {
      window.location.href = "teacher_dashboard.html";
    }, 1200);

  } catch (error) {
    message.style.color = "red";

    //error messages
    if (error.code === "auth/user-not-found") {
      message.innerText = "No account found with this email";
    } else if (error.code === "auth/wrong-password") {
      message.innerText = "Incorrect password";
    } else {
      message.innerText = error.message;
    }
  }
});
