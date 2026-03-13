"use client";

import { useMemo, useState } from "react";
import { Currency, TransactionType } from "../../types/finance";
import { formatCurrency } from "../../lib/currency";

type TransactionModalProps = {
  isOpen: boolean;
  type: TransactionType | null;
  currency: Currency;
  categories: string[];
  onClose: () => void;
  onSave: (input: {
    amount: number;
    category: string;
    date: string;
    note?: string;
  }) => void;
};

export default function TransactionModal({
  isOpen,
  type,
  currency,
  categories,
  onClose,
  onSave,
}: TransactionModalProps) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0] ?? "");
  const [date, setDate] = useState(today);
  const [note, setNote] = useState("");

  if (!isOpen || !type) return null;

  const isIncome = type === "income";
  const title = isIncome ? "Añadir ingreso" : "Añadir gasto";
  const accentClasses = isIncome
    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-emerald-300"
    : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-950/20 dark:text-red-300";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const parsedAmount = Number(amount);

    if (!parsedAmount || parsedAmount <= 0) return;
    if (!category.trim()) return;
    if (!date) return;

    onSave({
      amount: parsedAmount,
      category: category.trim(),
      date,
      note: note.trim(),
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 sm:items-center sm:p-5">
      <div className="sheet-up w-full max-w-xl rounded-t-[32px] bg-white p-5 shadow-[0_24px_80px_rgba(15,23,42,0.25)] sm:modal-pop sm:rounded-[32px] sm:p-6 dark:bg-zinc-950">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${accentClasses}`}
            >
              {title}
            </div>
            <h2 className="mt-3 text-2xl font-bold text-zinc-950 dark:text-zinc-50">
              {title}
            </h2>
            <p className="mt-1 text-sm text-muted">
              Registrá el movimiento en pocos segundos.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="pressable rounded-2xl px-3 py-2 text-sm font-semibold text-zinc-500 transition hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
          >
            Cerrar
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="amount"
                className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-200"
              >
                Monto
              </label>
              <input
                id="amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder={isIncome ? "350000" : "6000"}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-700 dark:focus:bg-zinc-900"
              />
              {amount && Number(amount) > 0 && (
                <p className="mt-2 text-xs text-muted">
                  Vista previa: {formatCurrency(Number(amount), currency)}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="category"
                className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-200"
              >
                Categoría
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-700 dark:focus:bg-zinc-900"
              >
                <option value="" disabled>
                  Seleccionar categoría
                </option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="date"
                className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-200"
              >
                Fecha
              </label>
              <input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-700 dark:focus:bg-zinc-900"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="note"
                className="mb-2 block text-sm font-semibold text-zinc-700 dark:text-zinc-200"
              >
                Nota opcional
              </label>
              <textarea
                id="note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={4}
                placeholder="Ej: cena con amigos"
                className="w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-400 focus:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-700 dark:focus:bg-zinc-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className={[
              "pressable mt-2 rounded-2xl px-4 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5",
              isIncome
                ? "bg-emerald-500 hover:bg-emerald-600"
                : "bg-red-500 hover:bg-red-600",
            ].join(" ")}
          >
            Guardar
          </button>
        </form>
      </div>
    </div>
  );
}