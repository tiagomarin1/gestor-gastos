import { DEFAULT_SETTINGS, Settings, Transaction } from "../types/finance";

const STORAGE_KEYS = {
  transactions: "expense-tracker-transactions",
  settings: "expense-tracker-settings",
};

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getTransactions(): Transaction[] {
  if (!isBrowser()) return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.transactions);
    if (!raw) return [];

    const parsed = JSON.parse(raw) as Transaction[];
    if (!Array.isArray(parsed)) return [];

    return parsed;
  } catch (error) {
    console.error("Error reading transactions from localStorage:", error);
    return [];
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  if (!isBrowser()) return;

  try {
    window.localStorage.setItem(
      STORAGE_KEYS.transactions,
      JSON.stringify(transactions)
    );
  } catch (error) {
    console.error("Error saving transactions to localStorage:", error);
  }
}

export function getSettings(): Settings {
  if (!isBrowser()) return DEFAULT_SETTINGS;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.settings);
    if (!raw) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(raw) as Partial<Settings>;

    return {
      currency: parsed.currency ?? DEFAULT_SETTINGS.currency,
      language: parsed.language ?? DEFAULT_SETTINGS.language,
      expenseCategories:
        parsed.expenseCategories ?? DEFAULT_SETTINGS.expenseCategories,
      incomeCategories:
        parsed.incomeCategories ?? DEFAULT_SETTINGS.incomeCategories,
    };
  } catch (error) {
    console.error("Error reading settings from localStorage:", error);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  if (!isBrowser()) return;

  try {
    window.localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (error) {
    console.error("Error saving settings to localStorage:", error);
  }
}