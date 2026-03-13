"use client";

import { useEffect } from "react";

export type ToastItem = {
  id: string;
  title: string;
  tone?: "success" | "danger" | "neutral";
};

type ToastStackProps = {
  toasts: ToastItem[];
  onRemove: (id: string) => void;
};

export default function ToastStack({
  toasts,
  onRemove,
}: ToastStackProps) {
  useEffect(() => {
    if (toasts.length === 0) return;

    const timers = toasts.map((toast) =>
      window.setTimeout(() => {
        onRemove(toast.id);
      }, 2400)
    );

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [toasts, onRemove]);

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[70] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3 sm:right-6 sm:top-6">
      {toasts.map((toast) => {
        const toneStyles = {
          success:
            "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-200",
          danger:
            "border-red-200 bg-red-50 text-red-800 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-200",
          neutral:
            "border-zinc-200 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100",
        };

        const tone = toast.tone ?? "neutral";

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-2xl border px-4 py-3 shadow-[0_20px_50px_rgba(15,23,42,0.14)] toast-in ${toneStyles[tone]}`}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold">{toast.title}</p>
              <button
                type="button"
                onClick={() => onRemove(toast.id)}
                className="rounded-lg px-2 py-1 text-xs font-semibold opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/5"
              >
                ✕
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}