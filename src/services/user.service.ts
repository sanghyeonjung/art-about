import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from './firebase';
import type { OnboardingData } from '../types';

export async function saveOnboardingData(uid: string, data: OnboardingData): Promise<void> {
  await setDoc(doc(db, 'users', uid), { ...data, onboardingDone: true }, { merge: true });
}

export async function getOnboardingStatus(uid: string): Promise<boolean> {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() && snap.data()?.onboardingDone === true;
}
