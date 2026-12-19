"use client";

import React, { useCallback, useEffect, useState } from "react";
import { X, ShieldCheck, SlidersHorizontal, BarChart3 } from "lucide-react";
import { useCookieConsent } from "@/components/providers/CookieConsentProvider";

interface CookiePreferencesDialogProps {
  initialPreferences: boolean;
  initialAnalytics: boolean;
  onSave: (next: { preferences: boolean; analytics: boolean }) => void;
  onClose: () => void;
}

const CookiePreferencesDialog: React.FC<CookiePreferencesDialogProps> = ({
  initialPreferences,
  initialAnalytics,
  onSave,
  onClose,
}) => {
  const [draftPreferences, setDraftPreferences] = useState(initialPreferences);
  const [draftAnalytics, setDraftAnalytics] = useState(initialAnalytics);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleSave = useCallback(() => {
    onSave({
      preferences: draftPreferences,
      analytics: draftAnalytics,
    });
  }, [onSave, draftPreferences, draftAnalytics]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Preferencias de cookies"
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl text-[var(--text-primary)] overflow-hidden"
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold tracking-tight">
              Preferencias de cookies
            </h2>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Elige qué categorías de cookies permitir. Las esenciales son
              necesarias para el funcionamiento del sitio.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar preferencias"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 pb-5 space-y-2.5">
          {/* Esenciales */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50">
            <div className="flex items-start gap-3 min-w-0">
              <ShieldCheck className="w-4 h-4 shrink-0 text-[var(--accent-secondary)] mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  Cookies esenciales
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                  Seguridad y funcionamiento básico del sitio.
                </p>
              </div>
            </div>
            <span className="text-[11px] font-medium text-[var(--text-muted)] shrink-0">
              Obligatorias
            </span>
          </div>

          {/* Preferencias */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-[var(--border-subtle)]">
            <div className="flex items-start gap-3 min-w-0">
              <SlidersHorizontal className="w-4 h-4 shrink-0 text-[var(--accent-secondary)] mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  Preferencias
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                  Recuerda tu tema visual y configuraciones.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center shrink-0 cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={draftPreferences}
                onChange={(e) => setDraftPreferences(e.target.checked)}
              />
              <span
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)] ${
                  draftPreferences
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--border-subtle)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    draftPreferences ? "translate-x-[18px]" : "translate-x-1"
                  }`}
                />
              </span>
            </label>
          </div>

          {/* Analítica */}
          <div className="flex items-center justify-between gap-4 p-3.5 rounded-xl border border-[var(--border-subtle)]">
            <div className="flex items-start gap-3 min-w-0">
              <BarChart3 className="w-4 h-4 shrink-0 text-[var(--accent-secondary)] mt-0.5" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  Analítica y rendimiento
                </p>
                <p className="text-[11px] sm:text-xs text-[var(--text-muted)] leading-relaxed mt-0.5">
                  Ayuda a entender cómo se usa el sitio para mejorarlo.
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center shrink-0 cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={draftAnalytics}
                onChange={(e) => setDraftAnalytics(e.target.checked)}
              />
              <span
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--accent)] ${
                  draftAnalytics
                    ? "bg-[var(--accent)]"
                    : "bg-[var(--border-subtle)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    draftAnalytics ? "translate-x-[18px]" : "translate-x-1"
                  }`}
                />
              </span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-[var(--border-subtle)]/70 bg-[var(--bg-elevated)]/30">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar sin guardar"
            className="px-4 py-2 rounded-xl text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
          >
            Cerrar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] hover:opacity-95 transition-opacity shadow-sm cursor-pointer"
          >
            Guardar preferencias
          </button>
        </div>
      </div>
    </div>
  );
};

export const CookiePreferencesModal: React.FC = () => {
  const { consent, setConsent, closePreferences, preferencesOpen } =
    useCookieConsent();

  const handleSave = useCallback(
    (next: { preferences: boolean; analytics: boolean }) => {
      setConsent({
        essential: true,
        preferences: next.preferences,
        analytics: next.analytics,
      });
      closePreferences();
    },
    [setConsent, closePreferences]
  );

  if (!preferencesOpen) return null;

  return (
    <CookiePreferencesDialog
      initialPreferences={consent.preferences}
      initialAnalytics={consent.analytics}
      onSave={handleSave}
      onClose={closePreferences}
    />
  );
};