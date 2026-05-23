import { create } from 'zustand';
import { User } from 'firebase/auth';
import { onAuthChange } from '../services/auth.service';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  initialized: false,
  setUser: (user) => set({ user, loading: false, initialized: true }),
}));

export const initAuth = () => {
  const { setUser } = useAuthStore.getState();
  return onAuthChange(setUser);
};
