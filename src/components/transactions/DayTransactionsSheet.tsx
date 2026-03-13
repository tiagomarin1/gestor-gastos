"use client";

import { Currency, Transaction } from "../../types/finance";
import { formatCurrency } from "../../lib/currency";
import { getCategoryIcon } from "../../lib/categoryIcons";

type DayTransactionsSheetProps = {
  date: string | null;
  transactions: Transaction[];
  currency: Currency;
  onDeleteTransaction: (id: string) => void;
  onClose: () => void;
};

function parseLocalDate(dateString: string): Date {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export default function DayTransactionsSheet({
  date,
  transactions,
  currency,
  onDeleteTransaction,
  onClose,
}: DayTransactionsSheetProps) {
  if (!date) return null;

  const formattedDate = parseLocalDate(date).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const incomeTotal = transactions
    .filter((tx) => tx.type === "income")
    .reduce((sum, tx) => sum + tx.amount, 0);

  const expenseTotal = transactions
    .filter((tx) => tx.type === "expense")
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <div className="fade-up">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Movimientos del día
          </p>
          <h3 className="mt-1 text-xl font-bold capitalize text-zinc-50">
            {formattedDate}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="pressable rounded-2xl px-3 py-2 text-sm font-semibold text-zinc-400 transition hover:bg-zinc-900"
        >
          Cerrar
        </button>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/50 bg-emerald-950/20 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
            Ingresos
          </p>
          <p className="mt-2 text-xl font-bold text-emerald-300">
            {formatCurrency(incomeTotal, currency)}
          </p>
        </div>

        <div className="rounded-2xl border border-red-900/50 bg-red-950/20 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-red-300">
            Gastos
          </p>
          <p className="mt-2 text-xl font-bold text-red-300">
            {formatCurrency(expenseTotal, currency)}
          </p>
        </div>
      </div>

      {transactions.length === 0 ? (
        <div className="mt-4 rounded-3xl border border-dashed border-zinc-700 bg-zinc-900/45 p-8 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800 text-2xl">
            🧾
          </div>
          <h4 className="mt-4 text-base font-semibold text-zinc-100">
            No hay movimientos registrados
          </h4>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Cuando registres ingresos o gastos en esta fecha, los vas a ver acá.
          </p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col gap-3">
          {transactions.map((tx) => {
            const isIncome = tx.type === "income";

            return (
              <div
                key={tx.id}
                className="surface-card pressable rounded-3xl p-4 transition hover:-translate-y-0.5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-800 text-lg">
                        {getCategoryIcon(tx.category)}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={[
                              "inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]",
                              isIncome
                                ? "bg-emerald-950/30 text-emerald-300"
                                : "bg-red-950/30 text-red-300",
                            ].join(" ")}
                          >
                            {isIncome ? "Ingreso" : "Gasto"}
                          </span>

                          <span className="truncate text-sm font-semibold text-zinc-100">
                            {tx.category}
                          </span>
                        </div>

                        {tx.note && (
                          <p className="mt-2 text-sm leading-6 text-zinc-400">
                            {tx.note}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <p
                      className={`text-base font-bold ${
                        isIncome ? "text-emerald-300" : "text-red-300"
                      }`}
                    >
                      {isIncome ? "+" : "-"}
                      {formatCurrency(tx.amount, currency)}
                    </p>

                    <button
                      type="button"
                      onClick={() => onDeleteTransaction(tx.id)}
                      className="pressable mt-3 rounded-xl px-2 py-1 text-xs font-semibold text-zinc-400 transition hover:bg-zinc-900 hover:text-red-400"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}