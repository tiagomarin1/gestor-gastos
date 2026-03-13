"use client";

import { getCalendarGrid } from "../../lib/calendar";
import { Language, Transaction } from "../../types/finance";

type MonthlyCalendarProps = {
  year: number;
  month: number;
  transactions: Transaction[];
  selectedDate: string | null;
  onSelectDate: (date: string) => void;
  language: Language;
  monthLabel: string;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

const WEEK_DAYS: Record<Language, string[]> = {
  es: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
  en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
};

export default function MonthlyCalendar({
  year,
  month,
  transactions,
  selectedDate,
  onSelectDate,
  language,
  monthLabel,
  onPrevMonth,
  onNextMonth,
}: MonthlyCalendarProps) {
  const calendarDays = getCalendarGrid(year, month, transactions);
  const labels = WEEK_DAYS[language];

  return (
    <section className="surface-card rounded-[24px] p-3 sm:rounded-[28px] sm:p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onPrevMonth}
          className="pressable rounded-xl px-2.5 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-900 sm:px-4"
        >
          ←
        </button>

        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Calendario
          </p>
          <h2 className="mt-1 text-lg font-bold capitalize text-zinc-100 sm:text-xl">
            {monthLabel}
          </h2>
        </div>

        <button
          type="button"
          onClick={onNextMonth}
          className="pressable rounded-xl px-2.5 py-2 text-sm font-semibold text-zinc-300 transition hover:bg-zinc-900 sm:px-4"
        >
          →
        </button>
      </div>

      <div className="mb-3 flex items-center justify-center gap-4 rounded-2xl bg-zinc-900 px-3 py-2 text-[11px] text-zinc-400">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Ingreso
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500" />
          Gasto
        </span>
      </div>

      <div className="mb-2 grid grid-cols-7 gap-1.5 sm:gap-3">
        {labels.map((label) => (
          <div
            key={label}
            className="text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-zinc-400 sm:text-[11px]"
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-3">
        {calendarDays.map((day, index) => {
          const isSelected = selectedDate === day.date;

          if (!day.isCurrentMonth) {
            return (
              <div
                key={`empty-${index}`}
                className="aspect-square rounded-[20px] bg-transparent sm:rounded-3xl"
              />
            );
          }

          return (
            <button
              key={day.date}
              type="button"
              onClick={() => onSelectDate(day.date)}
              className={[
                "calendar-cell flex aspect-square flex-col items-center justify-between rounded-[20px] border px-1 py-2 sm:rounded-3xl sm:p-3",
                isSelected
                  ? "border-zinc-100 bg-zinc-100 text-zinc-950 shadow-lg"
                  : "border-zinc-800 bg-zinc-900 text-zinc-100 hover:border-zinc-700 hover:bg-zinc-800",
              ].join(" ")}
            >
              <span className="text-xs font-bold sm:text-[15px]">
                {day.dayNumber}
              </span>

              <div className="flex items-center gap-1">
                {day.hasIncome && (
                  <span className="h-2 w-2 rounded-full bg-emerald-500 sm:h-2.5 sm:w-2.5" />
                )}

                {day.hasExpense && (
                  <span className="h-2 w-2 rounded-full bg-red-500 sm:h-2.5 sm:w-2.5" />
                )}

                {!day.hasIncome && !day.hasExpense && (
                  <span
                    className={[
                      "h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5",
                      isSelected ? "bg-zinc-500" : "bg-zinc-600",
                    ].join(" ")}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}