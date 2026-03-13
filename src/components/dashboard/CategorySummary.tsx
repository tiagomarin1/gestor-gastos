"use client";

import { useMemo, useState } from "react";
import {
  CategorySummaryItem,
  Currency,
  Language,
  TransactionType,
} from "../../types/finance";
import { formatCurrency } from "../../lib/currency";
import { getCategoryIcon } from "../../lib/categoryIcons";

type CategorySummaryProps = {
  incomeItems: CategorySummaryItem[];
  expenseItems: CategorySummaryItem[];
  currency: Currency;
  language: Language;
  isLoaded: boolean;
};

type CategoryListProps = {
  items: CategorySummaryItem[];
  type: TransactionType;
  currency: Currency;
  language: Language;
  isLoaded: boolean;
};

function getCopy(language: Language) {
  if (language === "en") {
    return {
      title: "Category summary",
      subtitle: "See where your money came from and where it went this month.",
      income: "Income",
      expense: "Expenses",
      emptyIncome: "No income recorded this month.",
      emptyExpense: "No expenses recorded this month.",
      transactions: "transactions",
      transaction: "transaction",
    };
  }

  return {
    title: "Resumen por categoría",
    subtitle: "Mirá de dónde vino tu dinero y en qué se fue durante este mes.",
    income: "Ingresos",
    expense: "Gastos",
    emptyIncome: "Todavía no hay ingresos cargados este mes.",
    emptyExpense: "Todavía no hay gastos cargados este mes.",
    transactions: "movimientos",
    transaction: "movimiento",
  };
}

function CategoryRow({
  item,
  type,
  currency,
  language,
}: {
  item: CategorySummaryItem;
  type: TransactionType;
  currency: Currency;
  language: Language;
}) {
  const progressTone =
    type === "income" ? "bg-emerald-400/90" : "bg-rose-400/90";

  const progressTrack =
    type === "income" ? "bg-emerald-950/50" : "bg-rose-950/40";

  const amountTone =
    type === "income" ? "text-emerald-300" : "text-rose-300";

  const copy = getCopy(language);
  const transactionLabel =
    item.count === 1 ? copy.transaction : copy.transactions;

  return (
    <div className="rounded-2xl border border-zinc-800/80 bg-zinc-950/35 p-3 sm:p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/80 text-lg">
            {getCategoryIcon(item.category)}
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-zinc-100 sm:text-[15px]">
              {item.category}
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              {item.count} {transactionLabel}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className={`text-sm font-bold sm:text-[15px] ${amountTone}`}>
            {formatCurrency(item.total, currency)}
          </p>
          <p className="mt-0.5 text-xs text-zinc-500">
            {item.percentage.toFixed(0)}%
          </p>
        </div>
      </div>

      <div className={`mt-3 h-2 overflow-hidden rounded-full ${progressTrack}`}>
        <div
          className={`h-full rounded-full ${progressTone} transition-all duration-500`}
          style={{ width: `${Math.max(item.percentage, 6)}%` }}
        />
      </div>
    </div>
  );
}

function CategoryList({
  items,
  type,
  currency,
  language,
  isLoaded,
}: CategoryListProps) {
  const copy = getCopy(language);

  if (!isLoaded) {
    return (
      <div className="space-y-3">
        <div className="h-20 animate-pulse rounded-2xl bg-zinc-900" />
        <div className="h-20 animate-pulse rounded-2xl bg-zinc-900" />
        <div className="h-20 animate-pulse rounded-2xl bg-zinc-900" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/30 px-6 py-8 text-center">
        <div className="text-3xl">{type === "income" ? "💸" : "🧾"}</div>
        <p className="mt-3 text-sm font-medium text-zinc-300">
          {type === "income" ? copy.emptyIncome : copy.emptyExpense}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <CategoryRow
          key={`${type}-${item.category}`}
          item={item}
          type={type}
          currency={currency}
          language={language}
        />
      ))}
    </div>
  );
}

export default function CategorySummary({
  incomeItems,
  expenseItems,
  currency,
  language,
  isLoaded,
}: CategorySummaryProps) {
  const copy = getCopy(language);
  const [activeTab, setActiveTab] = useState<TransactionType>("expense");

  const activeItems = useMemo(() => {
    return activeTab === "income" ? incomeItems : expenseItems;
  }, [activeTab, incomeItems, expenseItems]);

  return (
    <section className="glass-card rounded-[24px] p-4 sm:rounded-[28px] sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            {copy.title}
          </p>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">
            {copy.subtitle}
          </p>
        </div>

        <div className="inline-flex rounded-2xl border border-zinc-800 bg-zinc-950/60 p-1">
          <button
            type="button"
            onClick={() => setActiveTab("expense")}
            className={`pressable rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "expense"
                ? "bg-zinc-100 text-zinc-950"
                : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            {copy.expense}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("income")}
            className={`pressable rounded-xl px-4 py-2 text-sm font-semibold transition ${
              activeTab === "income"
                ? "bg-zinc-100 text-zinc-950"
                : "text-zinc-300 hover:bg-zinc-900"
            }`}
          >
            {copy.income}
          </button>
        </div>
      </div>

      <div className="mt-5">
        <CategoryList
          items={activeItems}
          type={activeTab}
          currency={currency}
          language={language}
          isLoaded={isLoaded}
        />
      </div>
    </section>
  );
}