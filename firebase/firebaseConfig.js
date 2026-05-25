import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Tus credenciales reales de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyA09Qrnnu1x1rg3M7spmx_t2oYNQd-0c2g",
  authDomain: "fotoapi-d116c.firebaseapp.com",
  projectId: "fotoapi-d116c",
  storageBucket: "fotoapi-d116c.firebasestorage.app",
  messagingSenderId: "468150335567",
  appId: "1:468150335567:web:afbd58226512f0607dd23a"
};

// 1. Inicializar Firebase App
const app = initializeApp(firebaseConfig);

// 2. Inicializar Firebase Auth con persistencia para React Native
// Esto evita que la sesión se cierre al reiniciar la app
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// 3. Inicializar Firestore (Base de datos)
const db = getFirestore(app);

// Exportamos las herramientas para usarlas en Login, Registro y Home
export { auth, db };