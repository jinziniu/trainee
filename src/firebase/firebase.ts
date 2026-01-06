// src/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD8ri6gm91y4U3kpH_Xd-ODqtPa30aWdLc",
  authDomain: "intergration-ffdcd.firebaseapp.com",
  projectId: "intergration-ffdcd",
  storageBucket: "intergration-ffdcd.firebasestorage.app",
  messagingSenderId: "182626978992",
  appId: "1:182626978992:web:b61d8f1ce8b44cb5e6ff75",
  measurementId: "G-76YCF6FZSY",
};

const app = initializeApp(firebaseConfig);

// 全局复用的 auth 实例
export const auth = getAuth(app);
