"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { Icon } from "./Icon";

export interface SnackbarMessage {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: "default" | "success" | "error";
}

interface SnackbarContextValue {
  showSnackbar: (opts: Omit<SnackbarMessage, "id">) => void;
}

const SnackbarContext = createContext<SnackbarContextValue>({
  showSnackbar: () => {},
});

export function SnackbarProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState<SnackbarMessage | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    setCurrent(null);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const showSnackbar = useCallback(
    (opts: Omit<SnackbarMessage, "id">) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      setCurrent({ ...opts, id: Date.now() });
      timerRef.current = setTimeout(() => {
        setCurrent(null);
      }, 4000);
    },
    []
  );

  return (
    <SnackbarContext.Provider value={{ showSnackbar }}>
      {children}
      {current && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 px-4 w-full max-w-md pointer-events-none"
        >
          <div className="pointer-events-auto flex items-center justify-between gap-3 rounded-md bg-inverse-surface text-inverse-on-surface px-4 py-3 shadow-m3-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {current.tone === "success" && (
                <Icon name="check_circle" size="sm" filled className="text-inverse-primary" />
              )}
              {current.tone === "error" && (
                <Icon name="error" size="sm" filled className="text-error" />
              )}
              <span className="md-body-medium truncate">{current.message}</span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {current.actionLabel && (
                <button
                  type="button"
                  onClick={() => {
                    current.onAction?.();
                    dismiss();
                  }}
                  className="md-label-large text-inverse-primary px-2 py-1 rounded-sm hover:bg-surface/10 transition-colors cursor-pointer"
                >
                  {current.actionLabel}
                </button>
              )}
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={dismiss}
                className="p-1 rounded-full hover:bg-surface/10 transition-colors cursor-pointer inline-flex items-center justify-center"
              >
                <Icon name="close" size="xs" />
              </button>
            </div>
          </div>
        </div>
      )}
    </SnackbarContext.Provider>
  );
}

export function useSnackbar() {
  return useContext(SnackbarContext);
}
