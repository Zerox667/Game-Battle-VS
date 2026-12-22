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

const firebaseConfig = {
  apiKey: "AIzaSyCwM6C-w3-aMwZJ8yR897HQScTKSgCZDAA",
  authDomain: "prism-clash.firebaseapp.com",
  databaseURL: "https://prism-clash-default-rtdb.firebaseio.com",
  projectId: "prism-clash",
  storageBucket: "prism-clash.firebasestorage.app",
  messagingSenderId: "736456185253",
  appId: "1:736456185253:web:aa390a9b3ebadcb134c44c"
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
