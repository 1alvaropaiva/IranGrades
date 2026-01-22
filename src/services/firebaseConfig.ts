import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  initializeFirestore, 
  persistentLocalCache, 
  persistentMultipleTabManager 
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBwuJeHYfxhWWGLrfOypVvfl5NllVJTdH4",
  authDomain: "lessonplans-b992f.firebaseapp.com",
  projectId: "lessonplans-b992f",
  storageBucket: "lessonplans-b992f.firebasestorage.app",
  messagingSenderId: "928314472822",
  appId: "1:928314472822:web:18747d2f7f41138998e257"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

export default app;
