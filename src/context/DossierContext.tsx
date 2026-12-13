import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

interface AllocationPrefill {
  pieceId?: string;
  cityIdx?: number;
  reqType?: 'appointment' | 'swatch';
  timestamp: number;
}

interface DossierContextValue {
  selectedIds: string[];
  togglePiece: (id: string) => void;
  addPiece: (id: string) => void;
  removePiece: (id: string) => void;
  hasPiece: (id: string) => boolean;
  clearDossier: () => void;
  dossierOpen: boolean;
  setDossierOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  fitGuideOpen: boolean;
  setFitGuideOpen: (open: boolean) => void;
  note: string;
  setNote: (val: string) => void;
  monogram: string;
  setMonogram: (val: string) => void;
  prefill: AllocationPrefill | null;
  requestAllocation: (opts?: {
    pieceId?: string;
    cityIdx?: number;
    reqType?: 'appointment' | 'swatch';
  }) => void;
}

const STORAGE_KEY = 'nafis.dossier.v1';
const MONOGRAM_KEY = 'nafis.monogram.v1';

const DossierContext = createContext<DossierContextValue | null>(null);

function loadInitialIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function loadInitialMonogram(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.localStorage.getItem(MONOGRAM_KEY) || '';
  } catch {
    return '';
  }
}

export function DossierProvider({ children }: { children: ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<string[]>(loadInitialIds);
  const [dossierOpen, setDossierOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [fitGuideOpen, setFitGuideOpen] = useState(false);
  const [note, setNote] = useState('');
  const [monogram, setMonogram] = useState(loadInitialMonogram);
  const [prefill, setPrefill] = useState<AllocationPrefill | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedIds));
    } catch {
      // ignore storage errors
    }
  }, [selectedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(MONOGRAM_KEY, monogram);
    } catch {
      // ignore storage errors
    }
  }, [monogram]);

  const togglePiece = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const addPiece = useCallback((id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removePiece = useCallback((id: string) => {
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const hasPiece = useCallback((id: string) => selectedIds.includes(id), [selectedIds]);

  const clearDossier = useCallback(() => setSelectedIds([]), []);

  const requestAllocation = useCallback(
    (opts?: { pieceId?: string; cityIdx?: number; reqType?: 'appointment' | 'swatch' }) => {
      if (opts?.pieceId) {
        setSelectedIds((prev) => (prev.includes(opts.pieceId!) ? prev : [...prev, opts.pieceId!]));
      }
      setPrefill({
        pieceId: opts?.pieceId,
        cityIdx: opts?.cityIdx,
        reqType: opts?.reqType,
        timestamp: Date.now(),
      });
      setDossierOpen(false);
      setSearchOpen(false);
      setFitGuideOpen(false);
      const target = document.getElementById('concierge');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  return (
    <DossierContext.Provider
      value={{
        selectedIds,
        togglePiece,
        addPiece,
        removePiece,
        hasPiece,
        clearDossier,
        dossierOpen,
        setDossierOpen,
        searchOpen,
        setSearchOpen,
        fitGuideOpen,
        setFitGuideOpen,
        note,
        setNote,
        monogram,
        setMonogram,
        prefill,
        requestAllocation,
      }}
    >
      {children}
    </DossierContext.Provider>
  );
}

export function useDossier() {
  const ctx = useContext(DossierContext);
  if (!ctx) throw new Error('useDossier must be used inside DossierProvider');
  return ctx;
}
