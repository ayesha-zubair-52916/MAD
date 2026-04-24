
// import { initializeApp } from "firebase/app";
// import { initializeAuth, getReactNativePersistence } from "firebase/auth";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { getFirestore } from "firebase/firestore";

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAoSqLo-3sKJI5ifDovMrjH5DmB_k2cCMk",
//   authDomain: "moviesapp-86961.firebaseapp.com",
//   projectId: "moviesapp-86961",
//   storageBucket: "moviesapp-86961.firebasestorage.app",
//   messagingSenderId: "999395778233",
//   appId: "1:999395778233:web:ca60ea51a27e50366f0568"
// };

// const app = initializeApp(firebaseConfig);

// export const auth = initializeAuth(app, {
//   persistence: getReactNativePersistence(AsyncStorage),
// });

// export const db = getFirestore(app);


import { initializeApp } from "firebase/app";
import { initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAoSqLo-3sKJI5ifDovMrjH5DmB_k2cCMk",
  authDomain: "moviesapp-86961.firebaseapp.com",
  projectId: "moviesapp-86961",
  storageBucket: "moviesapp-86961.firebasestorage.app",
  messagingSenderId: "999395778233",
  appId: "1:999395778233:web:ca60ea51a27e50366f0568"
};


const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app);

export const db = getFirestore(app);