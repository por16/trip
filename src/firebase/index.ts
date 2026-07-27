import { initializeApp } from 'firebase/app'
import { getDatabase, ref, set, get, child, update } from 'firebase/database'

const firebaseConfig = {
  apiKey: 'AIzaSyD-3ZSOoMDdQERVptHWrvY2dBM1brkeVi0',
  authDomain: 'trip-63869.firebaseapp.com',
  databaseURL: 'https://trip-63869-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'trip-63869',
  storageBucket: 'trip-63869.firebasestorage.app',
  messagingSenderId: '737458350270',
  appId: '1:737458350270:web:f5bf73bcd53feac83556ef',
  measurementId: 'G-ZX364F6PTV',
}

const app = initializeApp(firebaseConfig)
const db = getDatabase(app)

export { db, ref, set, get, child, update }
