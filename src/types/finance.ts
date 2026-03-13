export type TransactionType = "income" | "expense";

export type Currency = "ARS" | "USD" | "EUR";

export type Language = "es" | "en";

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  note?: string;
  createdAt: string;
};

export type Settings = {
  currency: Currency;
  language: Language;
  expenseCategories: string[];
  incomeCategories: string[];
};

export type CategorySummaryItem = {
  category: string;
  total: number;
  percentage: number;
  count: number;
};

export type MonthlyCategorySummary = {
  income: CategorySummaryItem[];
  expense: CategorySummaryItem[];
};

export const DEFAULT_EXPENSE_CATEGORIES: string[] = [
  "Comida",
  "Transporte",
  "Salidas",
  "Suscripciones",
  "Deporte",
  "Ropa",
  "Tecnología",
  "Compras",
  "General",
];

export const DEFAULT_INCOME_CATEGORIES: string[] = [
  "Sueldo",
  "Transferencia",
  "Ventas",
  "Ahorros",
  "Otros",
];

export const DEFAULT_SETTINGS: Settings = {
  currency: "ARS",
  language: "es",
  expenseCategories: DEFAULT_EXPENSE_CATEGORIES,
  incomeCategories: DEFAULT_INCOME_CATEGORIES,
};