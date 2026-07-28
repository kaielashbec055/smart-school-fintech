import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut, 
  onAuthStateChanged,
  GoogleAuthProvider
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot
} from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration from env or fallback constants
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyB5NmkPVUvXeTr1WXytsfzahQIQheRWM5k",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "school-ba3ce.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "school-ba3ce",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "school-ba3ce.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "594924945907",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:594924945907:web:787048acce039062d1d286"
};

// Initialize Firebase App
export const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

// Utility to recursively remove undefined fields so Firestore setDoc/updateDoc never fails
export const sanitizeForFirestore = (data) => {
  if (data === null || data === undefined) return null;
  if (Array.isArray(data)) {
    return data.map(item => sanitizeForFirestore(item));
  }
  if (typeof data === 'object' && !(data instanceof Date)) {
    const clean = {};
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined) {
        clean[key] = sanitizeForFirestore(value);
      }
    }
    return clean;
  }
  return data;
};

// Firebase Authentication Helpers
export const loginWithFirebase = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

export const registerWithFirebase = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    return { user: userCredential.user, error: null };
  } catch (error) {
    return { user: null, error: error.message };
  }
};

export const logoutWithFirebase = async () => {
  try {
    await firebaseSignOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Firestore Sync & Helper Functions
export const subscribeToCollection = (collectionName, callback) => {
  try {
    const colRef = collection(db, collectionName);
    return onSnapshot(colRef, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      callback(data);
    }, (err) => {
      console.warn(`Firestore subscription listener warning for ${collectionName}:`, err.message);
    });
  } catch (err) {
    console.warn(`Error setting up Firestore listener for ${collectionName}:`, err);
    return () => {};
  }
};

// Non-blocking fire-and-forget save to Firestore
export const saveToFirestore = async (collectionName, id, data) => {
  try {
    const sanitizedData = sanitizeForFirestore(data);
    const docRef = doc(db, collectionName, String(id));
    // Execute setDoc asynchronously
    setDoc(docRef, sanitizedData, { merge: true }).catch(err => {
      console.warn(`Firestore async save warning [${collectionName}/${id}]:`, err.message);
    });
    return { success: true };
  } catch (err) {
    console.warn(`Firestore save error [${collectionName}/${id}]:`, err.message);
    return { success: false, error: err.message };
  }
};

export const updateInFirestore = async (collectionName, id, data) => {
  try {
    const sanitizedData = sanitizeForFirestore(data);
    const docRef = doc(db, collectionName, String(id));
    updateDoc(docRef, sanitizedData).catch(err => {
      console.warn(`Firestore async update warning [${collectionName}/${id}]:`, err.message);
    });
    return { success: true };
  } catch (err) {
    console.warn(`Firestore update error [${collectionName}/${id}]:`, err.message);
    return { success: false, error: err.message };
  }
};

export const deleteFromFirestore = async (collectionName, id) => {
  try {
    const docRef = doc(db, collectionName, String(id));
    deleteDoc(docRef).catch(err => {
      console.warn(`Firestore async delete warning [${collectionName}/${id}]:`, err.message);
    });
    return { success: true };
  } catch (err) {
    console.warn(`Firestore delete error [${collectionName}/${id}]:`, err.message);
    return { success: false, error: err.message };
  }
};

// Seed Firestore initial dataset into database
export const seedInitialFirestoreData = async (initialDataMap) => {
  try {
    for (const [colName, items] of Object.entries(initialDataMap)) {
      if (Array.isArray(items)) {
        for (const item of items) {
          const docId = item.id ? String(item.id) : undefined;
          const sanitized = sanitizeForFirestore(item);
          if (docId) {
            setDoc(doc(db, colName, docId), sanitized, { merge: true }).catch(() => {});
          } else {
            addDoc(collection(db, colName), sanitized).catch(() => {});
          }
        }
      }
    }
    return { success: true };
  } catch (err) {
    console.warn('Firestore seeding warning:', err.message);
    return { success: false, error: err.message };
  }
};