import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import {
  getDatabase,
  ref,
  get,
  set,
  remove
} from "https://www.gstatic.com/firebasejs/11.6.1/firebase-database.js";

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
export const db = getDatabase(app);

export function leerProgresoLocal() {
  return {
    profile: JSON.parse(localStorage.getItem("prismclash-profile") || "null"),
    tower: JSON.parse(localStorage.getItem("prismclash-tower-v1") || "null"),
    highscore: localStorage.getItem("prismclash-highscore") || "0",
    soloByDiff: JSON.parse(localStorage.getItem("prismclash-solo-by-diff") || "null"),
    soloColorsByDiff: JSON.parse(localStorage.getItem("prismclash-solo-colors-by-diff") || "null"),
    updatedAt: Date.now()
  };
}

export async function subirProgresoNube(uid) {
  const payload = leerProgresoLocal();
  await set(ref(db, `users/${uid}/save`), payload);
  return payload;
}

export async function descargarYGuardarLocal(uid) {
  const snap = await get(ref(db, `users/${uid}/save`));
  if (!snap.exists()) return null;
  const data = snap.val();
  if (data.profile) localStorage.setItem("prismclash-profile", JSON.stringify(data.profile));
  if (data.tower) localStorage.setItem("prismclash-tower-v1", JSON.stringify(data.tower));
  if (data.highscore != null) localStorage.setItem("prismclash-highscore", String(data.highscore));
  if (data.soloByDiff) localStorage.setItem("prismclash-solo-by-diff", JSON.stringify(data.soloByDiff));
  if (data.soloColorsByDiff) localStorage.setItem("prismclash-solo-colors-by-diff", JSON.stringify(data.soloColorsByDiff));
  return data;
}

export async function borrarNubeUsuario(uid) {
  await remove(ref(db, `users/${uid}`));
  await remove(ref(db, `leaderboard/${uid}`));
}

export async function loginGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    return await signInWithPopup(auth, provider);
  } catch {
    return await signInWithRedirect(auth, provider);
  }
}

export {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
};
