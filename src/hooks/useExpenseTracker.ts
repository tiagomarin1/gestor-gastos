"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CategorySummaryItem,
  DEFAULT_SETTINGS,
  MonthlyCategorySummary,
  Settings,
  Transaction,
  TransactionType,
} from "../types/finance";
import {
  getSettings,
  getTransactions,
  saveSettings,
  saveTransactions,
} from "../lib/storage";
import { getMonthTransactions, getTransactionsByDate } from "../lib/calendar";

type AddTransactionInput = {
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  note?: string;
};

type UpdateSettingsInput = Partial<Settings>;

function getInitialTransactions(): Transaction[] {
  if (typeof window === "undefined") return [];
  return getTransactions();
}

function getInitialSettings(): Settings {
  if (typeof window === "undefined") return DEFAULT_SETTINGS;
  return getSettings();
}

function buildCategorySummary(
  transactions: Transaction[],
  type: TransactionType
): CategorySummaryItem[] {
  const filtered = transactions.filter(
    (transaction) => transaction.type === type
  );

  const total = filtered.reduce(
    (sum, transaction) => sum + transaction.amount,
    0
  );

  if (total === 0) return [];

  const grouped = filtered.reduce<Record<string, { total: number; count: number }>>(
    (acc, transaction) => {
      const key = transaction.category.trim();

      if (!acc[key]) {
        acc[key] = { total: 0, count: 0 };
      }

      acc[key].total += transaction.amount;
      acc[key].count += 1;

      return acc;
    },
    {}
  );

  return Object.entries(grouped)
    .map(([category, data]) => ({
      category,
      total: data.total,
      percentage: (data.total / total) * 100,
      count: data.count,
    }))
    .sort((a, b) => b.total - a.total);
}

export function useExpenseTracker() {
  const [transactions, setTransactions] = useState<Transaction[]>(
    getInitialTransactions
  );
  const [settings, setSettings] = useState<Settings>(getInitialSettings);

  const isLoaded = true;

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const addTransaction = useCallback((input: AddTransactionInput) => {
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      type: input.type,
      amount: input.amount,
      category: input.category.trim(),
      date: input.date,
      note: input.note?.trim() || "",
      createdAt: new Date().toISOString(),
    };

    setTransactions((prev) => [newTransaction, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions((prev) =>
      prev.filter((transaction) => transaction.id !== id)
    );
  }, []);

  const updateSettings = useCallback((input: UpdateSettingsInput) => {
    setSettings((prev) => ({
      ...prev,
      ...input,
    }));
  }, []);

  const addCategory = useCallback(
    (type: TransactionType, categoryName: string) => {
      const cleanName = categoryName.trim();
      if (!cleanName) return;

      if (type === "expense") {
        const exists = settings.expenseCategories.some(
          (category) => category.toLowerCase() === cleanName.toLowerCase()
        );

        if (exists) return;

        setSettings((prev) => ({
          ...prev,
          expenseCategories: [...prev.expenseCategories, cleanName],
        }));

        return;
      }

      const exists = settings.incomeCategories.some(
        (category) => category.toLowerCase() === cleanName.toLowerCase()
      );

      if (exists) return;

      setSettings((prev) => ({
        ...prev,
        incomeCategories: [...prev.incomeCategories, cleanName],
      }));
    },
    [settings.expenseCategories, settings.incomeCategories]
  );

  const removeCategory = useCallback(
    (type: TransactionType, categoryName: string) => {
      if (type === "expense") {
        setSettings((prev) => ({
          ...prev,
          expenseCategories: prev.expenseCategories.filter(
            (category) => category !== categoryName
          ),
        }));
        return;
      }

      setSettings((prev) => ({
        ...prev,
        incomeCategories: prev.incomeCategories.filter(
          (category) => category !== categoryName
        ),
      }));
    },
    []
  );

  const getDayTransactions = useCallback(
    (date: string): Transaction[] => {
      return getTransactionsByDate(transactions, date).sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
    },
    [transactions]
  );

  const getTransactionsForMonth = useCallback(
    (year: number, month: number): Transaction[] => {
      return getMonthTransactions(transactions, year, month).sort((a, b) => {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      });
    },
    [transactions]
  );

  const getMonthlySummary = useCallback(
    (year: number, month: number) => {
      const monthTransactions = getTransactionsForMonth(year, month);

      const incomeTotal = monthTransactions
        .filter((transaction) => transaction.type === "income")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      const expenseTotal = monthTransactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((sum, transaction) => sum + transaction.amount, 0);

      const balance = incomeTotal - expenseTotal;

      return {
        incomeTotal,
        expenseTotal,
        balance,
        transactions: monthTransactions,
      };
    },
    [getTransactionsForMonth]
  );

  const getMonthlyCategorySummary = useCallback(
    (year: number, month: number): MonthlyCategorySummary => {
      const monthTransactions = getTransactionsForMonth(year, month);

      return {
        income: buildCategorySummary(monthTransactions, "income"),
        expense: buildCategorySummary(monthTransactions, "expense"),
      };
    },
    [getTransactionsForMonth]
  );

  const expenseCategories = useMemo(
    () => settings.expenseCategories,
    [settings.expenseCategories]
  );

  const incomeCategories = useMemo(
    () => settings.incomeCategories,
    [settings.incomeCategories]
  );

  return {
    transactions,
    settings,
    isLoaded,
    expenseCategories,
    incomeCategories,
    addTransaction,
    deleteTransaction,
    updateSettings,
    addCategory,
    removeCategory,
    getDayTransactions,
    getTransactionsForMonth,
    getMonthlySummary,
    getMonthlyCategorySummary,
  };
}