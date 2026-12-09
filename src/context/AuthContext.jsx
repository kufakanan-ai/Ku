import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, firebaseReady } from '../firebase';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // Firebase auth user
  const [profile, setProfile] = useState(null); // Firestore users/{uid}: role, coins
  const [loading, setLoading] = useState(firebaseReady);

  useEffect(() => {
    if (!firebaseReady) return;
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        try {
          const snap = await getDoc(doc(db, 'users', u.uid));
          setProfile(snap.exists() ? snap.data() : null);
        } catch {
          setProfile(null);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });
  }, []);

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);

  const register = async (email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    // Rules only allow a plain customer profile with 0 coins; agents and admins are set by the backend.
    await setDoc(doc(db, 'users', cred.user.uid), {
      email,
      role: 'customer',
      coins: 0,
      agentId: null,
      createdAt: serverTimestamp(),
    });
    const snap = await getDoc(doc(db, 'users', cred.user.uid));
    setProfile(snap.data());
  };

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, profile, loading, login, register, logout, firebaseReady }}>
      {children}
    </AuthContext.Provider>
  );
}
