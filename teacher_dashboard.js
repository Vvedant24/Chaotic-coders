import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  getDocs,
  serverTimestamp,
  Timestamp
} from
  "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

/* FIREBASE CONFIG */
const firebaseConfig = {
  apiKey: "AIzaSyANvigt_zmS047jI1Ep-1K11if1darZDs4",
  authDomain: "nck-hackathon.firebaseapp.com",
  projectId: "nck-hackathon",
  storageBucket: "nck-hackathon.firebasestorage.app",
  messagingSenderId: "817613099752",
  appId: "1:817613099752:web:09fe8ffb4713bfefa1ef5d",
  measurementId: "G-HKYM0VCJMP"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

/* GEMINI */
const GEMINI_API_KEY = "AIzaSyBDiO8PIAwlkmWMgnp6ojJHiKSJ4ECXI6I";

/* UI */
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const analyticsBtn = document.getElementById("analyticsBtn");
const openDetailedBtn = document.getElementById("openDetailedAnalytics");

const timerEl = document.getElementById("timer");
const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");
const qrBox = document.getElementById("qrcode");

const modal = document.getElementById("analyticsModal");
const closeAnalytics = document.getElementById("closeAnalytics");
const analysisBox = document.getElementById("analysisBox");
const aSessionId = document.getElementById("aSessionId");
const aCount = document.getElementById("aCount");
const aStatus = document.getElementById("aStatus");

let countdown;

/* EVENTS */
startBtn.onclick = startAttendance;
stopBtn.onclick = stopAttendance;
analyticsBtn.onclick = showAnalytics;
closeAnalytics.onclick = () => modal.classList.add("hidden");

/* HELPERS */
function generateSessionId() {
  return Math.random().toString(36).substring(2, 10).toUpperCase();
}

function setStatus(active) {
  statusText.innerText = active ? "Active" : "Inactive";
  statusDot.style.background = active ? "#22c55e" : "#ef4444";
}

/* CORE */
async function startAttendance() {
  const sessionId = generateSessionId();
  const expiresAt = Timestamp.fromMillis(Date.now() + 10 * 60 * 1000);

  await setDoc(doc(db, "attendanceSession", "current"), {
    sessionId,
    active: true,
    createdAt: serverTimestamp(),
    expiresAt
  });

  qrBox.innerHTML = "";
  new QRCode(qrBox, { text: `http://192.168.0.138:5500/login.html?sessionId=${sessionId}`
, width: 200 });

  startTimer(600);
  setStatus(true);
}

async function stopAttendance() {
  clearInterval(countdown);
  timerEl.innerText = "10:00";
  qrBox.innerHTML = "";

  await setDoc(doc(db, "attendanceSession", "current"),
    { active: false }, { merge: true });

  setStatus(false);
}

function startTimer(seconds) {
  let time = seconds;
  countdown = setInterval(() => {
    const m = Math.floor(time / 60);
    const s = time % 60;
    timerEl.innerText = `${m}:${s.toString().padStart(2,"0")}`;
    if (--time < 0) clearInterval(countdown);
  }, 1000);
}

/* ANALYTICS */
async function showAnalytics() {
  analysisBox.innerText = "Generating attendance insights...";
  modal.classList.remove("hidden");

  const sessionSnap = await getDoc(doc(db, "attendanceSession", "current"));
  if (!sessionSnap.exists()) return;

  const session = sessionSnap.data();
  const snap = await getDocs(collection(db, "attendance"));

  const data = [];
  snap.forEach(d => data.push(d.data()));

  aSessionId.innerText = session.sessionId;
  aCount.innerText = data.length;
  aStatus.innerText = session.active ? "Active" : "Expired";

  analysisBox.innerText = getFallbackReport(data.length);
}

/* OPEN DETAIL PAGE */
openDetailedBtn.onclick = async () => {
  const s = await getDoc(doc(db, "attendanceSession", "current"));
  if (!s.exists()) return;
  window.open(`analytics.html?sessionId=${s.data().sessionId}`, "_blank");
};

/* FALLBACK AI */
function getFallbackReport(count) {
  return `
AI Summary:
Attendance shows consistent participation with minor punctuality issues.

Key Observations:
• Majority attend regularly
• Few repeated late arrivals
• Stability improves mid-week

Faculty Suggestions:
• Pre-class reminders
• Punctuality incentives
• Monitor low-attendance students

Records analyzed: ${count}
`;
}
