import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { SPECIMENS, isUnlocked, type Specimen } from '@/data/specimens';

const STORAGE_KEY = 'ambar.progress.v1';

export interface Progress {
  amber: number;
  bestDistance: number;
  bestRunAmber: number;
  runs: number;
  createdAt: string;
}

export interface RunResult {
  distance: number;
  amber: number;
}

interface ProgressContextValue {
  progress: Progress;
  loaded: boolean;
  addRun: (result: RunResult) => { newUnlocks: Specimen[] };
  reset: () => void;
}

const INITIAL: Progress = {
  amber: 0,
  bestDistance: 0,
  bestRunAmber: 0,
  runs: 0,
  createdAt: new Date().toISOString(),
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function sanitize(value: unknown): Progress {
  if (!value || typeof value !== 'object') return INITIAL;
  const raw = value as Partial<Progress>;
  return {
    amber: Number.isFinite(raw.amber) ? Math.max(0, Number(raw.amber)) : 0,
    bestDistance: Number.isFinite(raw.bestDistance)
      ? Math.max(0, Number(raw.bestDistance))
      : 0,
    bestRunAmber: Number.isFinite(raw.bestRunAmber)
      ? Math.max(0, Number(raw.bestRunAmber))
      : 0,
    runs: Number.isFinite(raw.runs) ? Math.max(0, Number(raw.runs)) : 0,
    createdAt:
      typeof raw.createdAt === 'string' ? raw.createdAt : INITIAL.createdAt,
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<Progress>(INITIAL);
  const [loaded, setLoaded] = useState(false);
  const current = useRef(progress);

  useEffect(() => {
    current.current = progress;
  }, [progress]);

  useEffect(() => {
    let alive = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!alive || !raw) return;
        try {
          setProgress(sanitize(JSON.parse(raw)));
        } catch {
          // Un dato corrupto no debe bloquear el museo.
        }
      })
      .finally(() => {
        if (alive) setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress)).catch(() => {
      // Sin almacenamiento la sesión sigue funcionando; solo no persiste.
    });
  }, [loaded, progress]);

  const addRun = useCallback((result: RunResult) => {
    const before = current.current;
    const amber = before.amber + Math.max(0, Math.round(result.amber));
    const next: Progress = {
      ...before,
      amber,
      bestDistance: Math.max(before.bestDistance, Math.round(result.distance)),
      bestRunAmber: Math.max(before.bestRunAmber, Math.round(result.amber)),
      runs: before.runs + 1,
    };
    const newUnlocks = SPECIMENS.filter(
      (specimen) =>
        isUnlocked(specimen, next.amber) && !isUnlocked(specimen, before.amber),
    );
    current.current = next;
    setProgress(next);
    return { newUnlocks };
  }, []);

  const reset = useCallback(() => {
    const next: Progress = { ...INITIAL, createdAt: new Date().toISOString() };
    current.current = next;
    setProgress(next);
  }, []);

  const value = useMemo(
    () => ({ progress, loaded, addRun, reset }),
    [addRun, loaded, progress, reset],
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress debe usarse dentro de ProgressProvider');
  }
  return context;
}
