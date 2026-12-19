"use client";

import React, { useCallback } from "react";
import { Cookie, SlidersHorizontal } from "lucide-react";
import { useCookieConsent } from "@/components/providers/CookieConsentProvider";

interface CookieBannerProps {
  onOpenPrivacy?: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  onOpenPrivacy,
}) => {
  const { hasConsented, isReady, preferencesOpen, setConsent, openPreferences } =
    useCookieConsent();

  const visible = isReady && !hasConsented && !preferencesOpen;

  const handleAcceptAll = useCallback(() => {
    setConsent({
      essential: true,
      preferences: true,
      analytics: true,
    });
  }, [setConsent]);

  const handleEssentialOnly = useCallback(() => {
    setConsent({
      essential: true,
      preferences: false,
      analytics: false,
    });
  }, [setConsent]);

  const handlePersonalize = useCallback(() => {
    openPreferences();
  }, [openPreferences]);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 left-4 z-40 w-[calc(100vw-2rem)] max-w-[360px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-xl shadow-2xl p-5 text-[var(--text-primary)]"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-xl bg-[var(--accent)]/12 text-[var(--accent)] shrink-0 mt-0.5">
          <Cookie className="w-4 h-4" />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <p className="text-sm font-semibold tracking-tight leading-snug">
            Uso de cookies
          </p>
          <p className="text-xs text-[var(--text-muted)] leading-relaxed">
            Usamos cookies para recordar tus preferencias y mejorar tu
            experiencia.
            {onOpenPrivacy && (
              <>
                {" "}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="underline underline-offset-2 hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                >
                  Ver política
                </button>
              </>
            )}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleEssentialOnly}
            className="w-full px-3 py-2 rounded-xl text-xs font-medium border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors whitespace-nowrap cursor-pointer"
          >
            Solo esenciales
          </button>
          <button
            type="button"
            onClick={handleAcceptAll}
            className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[var(--accent)] to-[var(--accent-secondary)] hover:opacity-95 transition-opacity shadow-sm whitespace-nowrap cursor-pointer"
          >
            Aceptar todo
          </button>
        </div>

        <button
          type="button"
          onClick={handlePersonalize}
          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]/70 transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span>Personalizar cookies</span>
        </button>
      </div>
    </div>
  );
};