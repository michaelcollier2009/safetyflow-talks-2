import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDG4Ovey1GO3IgneWDpFLdpaRHamomxnhM",
  authDomain: "safetyflow-mwcollier-1.firebaseapp.com",
  projectId: "safetyflow-mwcollier-1",
  storageBucket: "safetyflow-mwcollier-1.firebasestorage.app",
  messagingSenderId: "609610555708",
  appId: "1:609610555708:web:441707f5bd7f26fe633e39",
};

// Only initialize once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Core Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
export default app;
