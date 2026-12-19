"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

const CONSENT_COOKIE_KEY = "ryomixed_consent_v1";
const CONSENT_VERSION = 1;
// 180 días en segundos
const COOKIE_MAX_AGE = 180 * 24 * 60 * 60;

export interface CookieConsent {
  essential: boolean;
  preferences: boolean;
  analytics: boolean;
  version: number;
}

const DEFAULT_CONSENT: CookieConsent = {
  essential: true,
  preferences: false,
  analytics: false,
  version: CONSENT_VERSION,
};

const CONSENT_CHANGE_EVENT = "ryomixed:consent-change";

interface CookieConsentContextValue {
  consent: CookieConsent;
  hasConsented: boolean;
  isReady: boolean;
  setConsent: (next: Partial<CookieConsent> & { version?: number }) => void;
  openPreferences: () => void;
  closePreferences: () => void;
  preferencesOpen: boolean;
}

const CookieConsentContext = createContext<CookieConsentContextValue | undefined>(
  undefined
);

function parseConsentJson(raw: string | null): CookieConsent | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    if (
      parsed &&
      typeof parsed.version === "number" &&
      parsed.version === CONSENT_VERSION
    ) {
      return {
        essential: true,
        preferences: Boolean(parsed.preferences),
        analytics: Boolean(parsed.analytics),
        version: CONSENT_VERSION,
      };
    }
  } catch {
    // Ignorar JSON corrupto
  }
  return null;
}

function readStoredConsentRaw(): string | null {
  if (typeof window === "undefined") return null;

  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_COOKIE_KEY}=`));
    if (cookieMatch) {
      const value = cookieMatch.split("=").slice(1).join("=");
      const decoded = decodeURIComponent(value);
      if (parseConsentJson(decoded)) {
        return decoded;
      }
    }
  } catch {
    // Ignorar errores de lectura de cookie
  }

  try {
    const raw = window.localStorage.getItem(CONSENT_COOKIE_KEY);
    if (raw && parseConsentJson(raw)) {
      return raw;
    }
  } catch {
    // Ignorar errores de localStorage
  }

  return null;
}

function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CONSENT_COOKIE_KEY) {
      callback();
    }
  };

  window.addEventListener(CONSENT_CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(CONSENT_CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getServerConsentSnapshot(): string | null {
  return null;
}

function writeStoredConsent(updated: CookieConsent): void {
  const serialized = JSON.stringify(updated);

  try {
    const cookieValue = encodeURIComponent(serialized);
    const secure =
      typeof window !== "undefined" && window.location.protocol === "https:"
        ? "; Secure"
        : "";
    document.cookie = `${CONSENT_COOKIE_KEY}=${cookieValue}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
  } catch {
    // Ignorar si el navegador restringe cookies
  }

  try {
    window.localStorage.setItem(CONSENT_COOKIE_KEY, serialized);
  } catch {
    // Ignorar si el navegador restringe localStorage
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CONSENT_CHANGE_EVENT));
  }
}

export function CookieConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawConsent = useSyncExternalStore(
    subscribeConsent,
    readStoredConsentRaw,
    getServerConsentSnapshot
  );

  const [isReady, setIsReady] = useState(false);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setIsReady(true);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const parsedConsent = parseConsentJson(rawConsent);
  const hasConsented = parsedConsent !== null;

  const setConsent = useCallback(
    (next: Partial<CookieConsent> & { version?: number }) => {
      const base = parseConsentJson(readStoredConsentRaw()) ?? DEFAULT_CONSENT;
      const updated: CookieConsent = {
        ...DEFAULT_CONSENT,
        ...base,
        ...next,
        essential: true,
        version: CONSENT_VERSION,
      };
      writeStoredConsent(updated);
    },
    []
  );

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  useEffect(() => {
    if (!preferencesOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePreferences();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [preferencesOpen, closePreferences]);

  return (
    <CookieConsentContext.Provider
      value={{
        consent: parsedConsent ?? DEFAULT_CONSENT,
        hasConsented,
        isReady,
        setConsent,
        openPreferences,
        closePreferences,
        preferencesOpen,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error(
      "useCookieConsent debe usarse dentro de CookieConsentProvider"
    );
  }
  return ctx;
}