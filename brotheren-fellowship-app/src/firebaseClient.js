import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Replace with your Firebase project config from Firebase Console -> Project Settings
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "YOUR_FIREBASE_API_KEY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "YOUR_PROJECT.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "YOUR_PROJECT_ID",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "YOUR_PROJECT.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "YOUR_SENDER_ID",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "YOUR_APP_ID"
};

let storage = null;

try {
  const isConfigured =
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== "YOUR_FIREBASE_API_KEY" &&
    firebaseConfig.storageBucket &&
    firebaseConfig.storageBucket !== "YOUR_PROJECT.appspot.com";

  if (isConfigured) {
    const app = initializeApp(firebaseConfig);
    storage = getStorage(app);
  }
} catch (err) {
  console.warn('Firebase init skipped:', err);
}

/**
 * Upload audio file to Firebase Storage as extra/fallback storage.
 * Returns public download URL or null.
 */
export async function uploadAudioToFirebase(file) {
  if (!storage || !file) return null;
  try {
    const fileExt = file.name ? file.name.split('.').pop() : 'mp3';
    const cleanName = `${Date.now()}_${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
    const storageRef = ref(storage, `songs/audio/${cleanName}`);
    await uploadBytes(storageRef, file);
    const downloadUrl = await getDownloadURL(storageRef);
    return downloadUrl;
  } catch (err) {
    console.error('Firebase Storage upload error:', err);
    return null;
  }
}

export { storage };
