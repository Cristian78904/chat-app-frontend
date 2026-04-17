// store/authStore.ts
import { create } from 'zustand';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User
} from 'firebase/auth';
import { auth } from '@/lib/firebase';

interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
}

// Definir el tipo del error de Firebase
interface FirebaseError {
  message: string;
  code?: string;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  error: null,

  login: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null });
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const error = err as FirebaseError;
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  register: async (email: string, password: string) => {
    try {
      set({ loading: true, error: null });
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err: unknown) {
      const error = err as FirebaseError;
      set({ error: error.message });
      throw error;
    } finally {
      set({ loading: false });
    }
  },

  logout: async () => {
    try {
      await signOut(auth);
      set({ user: null });
    } catch (err: unknown) {
      const error = err as FirebaseError;
      set({ error: error.message });
    }
  },

  setUser: (user: User | null) => set({ user, loading: false }),
  setLoading: (loading: boolean) => set({ loading }),
}));

// Escuchar cambios en el estado de autenticación
onAuthStateChanged(auth, (user: User | null) => {
  useAuthStore.getState().setUser(user);
});