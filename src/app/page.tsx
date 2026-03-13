"use client";

import { useMemo, useState } from "react";
import SummaryCards from "../components/dashboard/SummaryCards";
import CategorySummary from "../components/dashboard/CategorySummary";
import MonthlyCalendar from "../components/calendar/MonthlyCalendar";
import SettingsModal from "../components/settings/SettingsModal";
import DayTransactionsSheet from "../components/transactions/DayTransactionsSheet";
import FabMenu from "../components/transactions/FabMenu";
import TransactionModal from "../components/transactions/TransactionModal";
import ToastStack, { ToastItem } from "../components/ui/ToastStack";
import { useExpenseTracker } from "../hooks/useExpenseTracker";

type ModalType = "income" | "expense" | null;

export default function HomePage() {
  const {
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
  } = useExpenseTracker();

  const today = new Date();
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [modalSession, setModalSession] = useState(0);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const monthSummary = useMemo(() => {
    return getMonthlySummary(currentYear, currentMonth);
  }, [currentYear, currentMonth, getMonthlySummary]);

  const monthCategorySummary = useMemo(() => {
    return getMonthlyCategorySummary(currentYear, currentMonth);
  }, [currentYear, currentMonth, getMonthlyCategorySummary]);

  const monthTransactions = useMemo(() => {
    return getTransactionsForMonth(currentYear, currentMonth);
  }, [currentYear, currentMonth, getTransactionsForMonth]);

  const selectedDayTransactions = useMemo(() => {
    if (!selectedDate) return [];
    return getDayTransactions(selectedDate);
  }, [selectedDate, getDayTransactions]);

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat(
      settings.language === "es" ? "es-AR" : "en-US",
      {
        month: "long",
        year: "numeric",
      }
    ).format(new Date(currentYear, currentMonth, 1));
  }, [currentYear, currentMonth, settings.language]);

  function showToast(title: string, tone: ToastItem["tone"] = "success") {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, title, tone }]);
  }

  function removeToast(id: string) {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
      return;
    }

    setCurrentMonth((prev) => prev - 1);
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
      return;
    }

    setCurrentMonth((prev) => prev + 1);
  }

  function handleOpenIncomeModal() {
    setModalSession((prev) => prev + 1);
    setModalType("income");
  }

  function handleOpenExpenseModal() {
    setModalSession((prev) => prev + 1);
    setModalType("expense");
  }

  function handleCloseModal() {
    setModalType(null);
  }

  function handleSaveTransaction(input: {
    amount: number;
    category: string;
    date: string;
    note?: string;
  }) {
    if (!modalType) return;

    addTransaction({
      type: modalType,
      amount: input.amount,
      category: input.category,
      date: input.date,
      note: input.note,
    });

    showToast(
      modalType === "income" ? "Ingreso guardado" : "Gasto guardado",
      "success"
    );

    setModalType(null);
  }

  function handleDeleteTransaction(id: string) {
    deleteTransaction(id);
    showToast("Transacción eliminada", "danger");
  }

  function handleUpdateSettings(input: Parameters<typeof updateSettings>[0]) {
    updateSettings(input);
    showToast("Configuración actualizada", "neutral");
  }

  function handleAddCategory(
    type: "income" | "expense",
    categoryName: string
  ) {
    addCategory(type, categoryName);
    showToast("Categoría agregada", "success");
  }

  function handleRemoveCategory(
    type: "income" | "expense",
    categoryName: string
  ) {
    removeCategory(type, categoryName);
    showToast("Categoría eliminada", "danger");
  }

  return (
    <main className="app-shell pb-24 md:pb-28">
      <ToastStack toasts={toasts} onRemove={removeToast} />

      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-6 lg:px-8">
        <div className="fade-up grid gap-4 md:gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <section className="flex flex-col gap-4 md:gap-6">
            <header className="glass-card rounded-[24px] px-4 py-4 sm:rounded-[28px] sm:px-6 sm:py-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400 sm:text-xs">
                    Gestor de gastos
                  </p>
                  <h1 className="mt-2 text-2xl font-bold capitalize text-zinc-50 sm:text-4xl">
                    {monthLabel}
                  </h1>
                  <p className="mt-2 hidden text-sm text-zinc-400 sm:block">
                    Registrá ingresos y gastos en segundos con una vista clara
                    del mes.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(true)}
                  className="pressable surface-card rounded-2xl px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:-translate-y-0.5 hover:bg-zinc-900"
                >
                  Configuración
                </button>
              </div>
            </header>

            <SummaryCards
              currency={settings.currency}
              incomeTotal={monthSummary.incomeTotal}
              expenseTotal={monthSummary.expenseTotal}
              balance={monthSummary.balance}
              isLoaded={isLoaded}
            />

            <CategorySummary
              incomeItems={monthCategorySummary.income}
              expenseItems={monthCategorySummary.expense}
              currency={settings.currency}
              language={settings.language}
              isLoaded={isLoaded}
            />

            <MonthlyCalendar
              year={currentYear}
              month={currentMonth}
              transactions={monthTransactions}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              language={settings.language}
              monthLabel={monthLabel}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />

            <section className="surface-card rounded-[24px] p-4 md:hidden">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    Vista rápida
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-zinc-100">
                    Movimientos del día
                  </h2>
                </div>
              </div>

              {selectedDate ? (
                <div className="mt-4 rounded-3xl border border-zinc-800 bg-zinc-900/55 p-4">
                  <DayTransactionsSheet
                    date={selectedDate}
                    transactions={selectedDayTransactions}
                    currency={settings.currency}
                    onDeleteTransaction={handleDeleteTransaction}
                    onClose={() => setSelectedDate(null)}
                  />
                </div>
              ) : (
                <div className="mt-4 rounded-3xl border border-dashed border-zinc-700 bg-zinc-900/50 p-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-zinc-800 text-xl">
                    📅
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">
                    Elegí un día del calendario
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-zinc-400">
                    Tocá una fecha para ver sus movimientos.
                  </p>
                </div>
              )}
            </section>
          </section>

          <aside className="hidden flex-col gap-6 lg:flex">
            <section className="surface-card rounded-[28px] p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    Vista rápida
                  </p>
                  <h2 className="mt-1 text-lg font-semibold text-zinc-100">
                    Movimientos del día
                  </h2>
                </div>
              </div>

              {selectedDate ? (
                <div className="mt-4 rounded-3xl border border-zinc-800 bg-zinc-900/55 p-4">
                  <DayTransactionsSheet
                    date={selectedDate}
                    transactions={selectedDayTransactions}
                    currency={settings.currency}
                    onDeleteTransaction={handleDeleteTransaction}
                    onClose={() => setSelectedDate(null)}
                  />
                </div>
              ) : (
                <div className="mt-4 rounded-3xl border border-dashed border-zinc-700 bg-zinc-900/50 p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-800 text-2xl">
                    📅
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-zinc-100">
                    Elegí un día del calendario
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    Tocá cualquier fecha para ver sus movimientos y administrar
                    los registros del día.
                  </p>
                </div>
              )}
            </section>
          </aside>
        </div>
      </div>

      <FabMenu
        onAddIncome={handleOpenIncomeModal}
        onAddExpense={handleOpenExpenseModal}
      />

      {modalType && (
        <TransactionModal
          key={`${modalType}-${modalSession}`}
          isOpen={true}
          type={modalType}
          currency={settings.currency}
          categories={
            modalType === "income" ? incomeCategories : expenseCategories
          }
          onClose={handleCloseModal}
          onSave={handleSaveTransaction}
        />
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        settings={settings}
        onClose={() => setIsSettingsOpen(false)}
        onUpdateSettings={handleUpdateSettings}
        onAddCategory={handleAddCategory}
        onRemoveCategory={handleRemoveCategory}
      />
    </main>
  );
}