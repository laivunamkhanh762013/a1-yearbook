/**
 * firebase.js — Firebase Realtime Database Integration
 * Kỷ yếu A1 (2024 - 2028)
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-database.js";

export const firebaseConfig = {
  apiKey: "AIzaSyAGk_PVH9MHzZ3HhgFVf7c1hdH1d-i9yhc",
  authDomain: "a1-chat-52003.firebaseapp.com",
  databaseURL: "https://a1-chat-52003-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "a1-chat-52003",
  storageBucket: "a1-chat-52003.firebasestorage.app",
  messagingSenderId: "690983023454",
  appId: "1:690983023454:web:ebeb8a12b11ffc46f715cf"
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);

export function sendMessage(text) {
  const msg = (text || "").trim();
  if (!msg) return;
  push(ref(db, "chat"), {
    text: msg,
    time: Date.now()
  });
}
