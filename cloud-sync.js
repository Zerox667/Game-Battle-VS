import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  getDatabase,
  ref,
  set,
  get,
  remove
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// Pon aquí la config de tu proyecto Firebase (misma app de Prism Clash)
const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "prism-clash-default-rtdb.firebaseapp.com",
  databaseURL: "https://prism-clash-default-rtdb.firebaseio.com",
  projectId: "prism-clash",
  storageBucket: "prism-clash.appspot.com",
  messagingSenderId: "TU_SENDER_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const db = getDatabase(app);
const googleProvider = new GoogleAuthProvider();

export const loginGoogle = () => signInWithPopup(auth, googleProvider);
export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};

const LOCAL_KEYS = [
  "prismclash-profile",
  "prismclash-tower-v1",
  "prismclash-highscore",
  "prismclash-solo-by-diff",
  "prismclash-solo-colors-by-diff"
];

export async function subirProgresoNube(uid) {
  const snapshot = {};
  for (const k of LOCAL_KEYS) {
    snapshot[k] = localStorage.getItem(k);
  }
  const payload = {
    updatedAt: Date.now(),
    data: snapshot
  };
  await set(ref(db, `users/${uid}/save`), payload);
  return payload;
}

export async function descargarYGuardarLocal(uid) {
  const snap = await get(ref(db, `users/${uid}/save`));
  if (!snap.exists()) return null;
  const payload = snap.val();
  const data = payload?.data || {};
  for (const k of LOCAL_KEYS) {
    if (Object.prototype.hasOwnProperty.call(data, k) && data[k] !== null) {
      localStorage.setItem(k, data[k]);
    }
  }
  return payload;
}

export async function borrarNubeUsuario(uid) {
  await remove(ref(db, `users/${uid}`));
}
