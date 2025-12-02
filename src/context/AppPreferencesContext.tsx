import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../../firebaseConfig';
import type { SafetyFocus } from '../data/trainings';

type AppLanguage = 'en' | 'es';

interface AppPreferencesValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  safetyFocus: SafetyFocus;
  setSafetyFocus: (focus: SafetyFocus) => void;
  loading: boolean;
}

const DEFAULT_LANGUAGE: AppLanguage = 'en';
const DEFAULT_FOCUS: SafetyFocus = 'OSHA_CONSTRUCTION';

const AppPreferencesContext = createContext<AppPreferencesValue | undefined>(
  undefined,
);

const AppPreferencesProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [language, setLanguageState] =
    useState<AppLanguage>(DEFAULT_LANGUAGE);
  const [safetyFocus, setSafetyFocusState] =
    useState<SafetyFocus>(DEFAULT_FOCUS);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // Watch auth state so we know which user to load prefs for
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserId(user.uid);
      } else {
        setUserId(null);
        setLanguageState(DEFAULT_LANGUAGE);
        setSafetyFocusState(DEFAULT_FOCUS);
        setLoading(false);
      }
    });

    return unsub;
  }, []);

  // Load preferences from Firestore when we know the userId
  useEffect(() => {
    if (!userId) {
      return;
    }

    const loadPrefs = async () => {
      setLoading(true);
      try {
        const ref = doc(db, 'users', userId);
        const snap = await getDoc(ref);

        if (!snap.exists()) {
          // Initialize with defaults if no doc yet
          await setDoc(ref, {
            language: DEFAULT_LANGUAGE,
            safetyFocus: DEFAULT_FOCUS,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });

          setLanguageState(DEFAULT_LANGUAGE);
          setSafetyFocusState(DEFAULT_FOCUS);
        } else {
          const data: any = snap.data();

          const langRaw = (data.language ?? DEFAULT_LANGUAGE) as
            | AppLanguage
            | string;
          const lang: AppLanguage =
            langRaw === 'es' ? 'es' : 'en';

          const focusRaw = data.safetyFocus as
            | SafetyFocus
            | undefined;
          const focus: SafetyFocus =
            focusRaw ?? DEFAULT_FOCUS;

          setLanguageState(lang);
          setSafetyFocusState(focus);
        }
      } catch (err) {
        console.error('Error loading user preferences', err);
      } finally {
        setLoading(false);
      }
    };

    void loadPrefs();
  }, [userId]);

  const persist = async (updates: {
    language?: AppLanguage;
    safetyFocus?: SafetyFocus;
  }) => {
    if (!userId) return;
    try {
      const ref = doc(db, 'users', userId);
      await setDoc(
        ref,
        {
          ...updates,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
    } catch (err) {
      console.error('Error saving user preferences', err);
    }
  };

  const setLanguage = (lang: AppLanguage) => {
    setLanguageState(lang);
    void persist({ language: lang });
  };

  const setSafetyFocus = (focus: SafetyFocus) => {
    setSafetyFocusState(focus);
    void persist({ safetyFocus: focus });
  };

  const value: AppPreferencesValue = {
    language,
    setLanguage,
    safetyFocus,
    setSafetyFocus,
    loading,
  };

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
};

const useAppPreferences = (): AppPreferencesValue => {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error(
      'useAppPreferences must be used within AppPreferencesProvider',
    );
  }
  return ctx;
};

export { AppPreferencesContext, AppPreferencesProvider, useAppPreferences };
export default AppPreferencesProvider;

// Re-exported types for screens that import from this context
export type Language = AppLanguage;
export type { SafetyFocus };
