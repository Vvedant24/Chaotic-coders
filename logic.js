console.log("logic.js loaded ✅");

// =====================
// 1. DUMMY DATA & CONFIG
// =====================
const USERS = [
  { email: "demo", password: "123" },
  { email: "student1@test.com", password: "123" }
];

// =====================
// 2. SETUP ON PAGE LOAD
// =====================
// Check if we are on the Login Page or Attendance Page
const params = new URLSearchParams(window.location.search);
const sessionId = params.get("sessionId");

// Handle "Session ID" display (Only runs if element exists)
const sessionDisplay = document.getElementById("sessionDisplay");
if (sessionDisplay) {
  sessionDisplay.innerText = sessionId ? "🔵 Session: " + sessionId : "🔴 Scan QR first";
}

// Handle "User Name" display (Only runs if element exists)
const userDisplay = document.getElementById("displayUser");
if (userDisplay) {
  userDisplay.innerText = localStorage.getItem("user") || "Unknown";
}


// =====================
// 3. LOGIN FUNCTION
// =====================
function login() {
  console.log("Login clicked");

  const emailInput = document.getElementById("email");
  const passInput = document.getElementById("password");
  const msg = document.getElementById("message");

  // Safety check: Do elements exist?
  if (!emailInput || !passInput) return;

  const email = emailInput.value.trim();
  const password = passInput.value.trim();

  // 1. Check if Session exists
  if (!sessionId) {
    msg.innerText = "❌ Scan QR again";
    return;
  }

  // 2. Check User credentials
  const user = USERS.find(u => u.email === email && u.password === password);

  if (!user) {
    msg.innerText = "❌ Wrong login (Try: demo / 123)";
    return;
  }

  // 3. SUCCESS: Save data
  localStorage.setItem("user", email);
  localStorage.setItem("sessionId", sessionId);

  // 4. REDIRECT (This was missing in your code!)
  msg.style.color = "#00ff80";
  msg.innerText = "✅ Success! Redirecting...";
  
  setTimeout(() => {
      window.location.href = "student_attendance.html";
  }, 1000);
}


// =====================
// 4. OTP FUNCTIONS (Required for Next Page)
// =====================
function generateOTP() {
  console.log("Generating OTP...");
  
  // Create a random code
  const otp = Math.floor(1000 + Math.random() * 9000);
  localStorage.setItem("otp", otp);

  // Show Alert (Since we have no backend)
  alert("🔐 YOUR OTP IS: " + otp);

  // Show the Verify Step
  document.getElementById("step-request").classList.add("hidden");
  document.getElementById("step-verify").classList.remove("hidden");
}

function verifyOTP() {
  const entered = document.getElementById("otpInput").value;
  const actual = localStorage.getItem("otp");

  if (entered === actual) {
    // Show Success Step
    document.getElementById("step-verify").classList.add("hidden");
    document.getElementById("step-success").classList.remove("hidden");
  } else {
    alert("❌ Invalid OTP! Try again.");
  }
}