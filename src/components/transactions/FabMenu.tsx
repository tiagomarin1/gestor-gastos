"use client";

import { useState } from "react";

type FabMenuProps = {
  onAddIncome: () => void;
  onAddExpense: () => void;
};

export default function FabMenu({
  onAddIncome,
  onAddExpense,
}: FabMenuProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleToggle() {
    setIsOpen((prev) => !prev);
  }

  function handleAddIncome() {
    onAddIncome();
    setIsOpen(false);
  }

  function handleAddExpense() {
    onAddExpense();
    setIsOpen(false);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isOpen && (
        <div className="fade-up flex flex-col items-end gap-2">
          <button
            type="button"
            onClick={handleAddIncome}
            className="surface-card rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-sm font-semibold text-emerald-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50 dark:border-emerald-900/50 dark:bg-zinc-900 dark:text-emerald-300 dark:hover:bg-emerald-950/20"
          >
            + Añadir ingreso
          </button>

          <button
            type="button"
            onClick={handleAddExpense}
            className="surface-card rounded-2xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-700 shadow-lg transition hover:-translate-y-0.5 hover:bg-red-50 dark:border-red-900/50 dark:bg-zinc-900 dark:text-red-300 dark:hover:bg-red-950/20"
          >
            − Añadir gasto
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={handleToggle}
        aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-zinc-950 text-3xl font-light text-white shadow-[0_18px_40px_rgba(15,23,42,0.28)] transition duration-200 hover:scale-[1.04] hover:bg-black dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100"
      >
        {isOpen ? "×" : "+"}
      </button>
    </div>
  );
}