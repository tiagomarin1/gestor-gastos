import { Transaction } from "../types/finance";

export type CalendarDay = {
  date: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  hasIncome: boolean;
  hasExpense: boolean;
};

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function getMonthDays(year: number, month: number): Date[] {
  const days: Date[] = [];
  const lastDay = new Date(year, month + 1, 0);

  for (let i = 1; i <= lastDay.getDate(); i++) {
    days.push(new Date(year, month, i));
  }

  return days;
}

export function getCalendarGrid(
  year: number,
  month: number,
  transactions: Transaction[]
): CalendarDay[] {
  const days = getMonthDays(year, month);
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const grid: CalendarDay[] = [];

  for (let i = 0; i < firstDayOfWeek; i++) {
    grid.push({
      date: "",
      dayNumber: 0,
      isCurrentMonth: false,
      hasIncome: false,
      hasExpense: false,
    });
  }

  for (const day of days) {
    const dateString = formatLocalDate(day);

    const dayTransactions = transactions.filter((transaction) => {
      return transaction.date === dateString;
    });

    const hasIncome = dayTransactions.some(
      (transaction) => transaction.type === "income"
    );
    const hasExpense = dayTransactions.some(
      (transaction) => transaction.type === "expense"
    );

    grid.push({
      date: dateString,
      dayNumber: day.getDate(),
      isCurrentMonth: true,
      hasIncome,
      hasExpense,
    });
  }

  return grid;
}

export function getTransactionsByDate(
  transactions: Transaction[],
  date: string
): Transaction[] {
  return transactions.filter((transaction) => transaction.date === date);
}

export function getMonthTransactions(
  transactions: Transaction[],
  year: number,
  month: number
): Transaction[] {
  return transactions.filter((transaction) => {
    const [transactionYear, transactionMonth] = transaction.date
      .split("-")
      .map(Number);

    return (
      transactionYear === year &&
      transactionMonth === month + 1
    );
  });
}