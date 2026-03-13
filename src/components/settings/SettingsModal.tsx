"use client";

import { useMemo, useState } from "react";
import { Currency, Language, Settings, TransactionType } from "../../types/finance";

type SettingsModalProps = {
  isOpen: boolean;
  settings: Settings;
  onClose: () => void;
  onUpdateSettings: (input: Partial<Settings>) => void;
  onAddCategory: (type: TransactionType, categoryName: string) => void;
  onRemoveCategory: (type: TransactionType, categoryName: string) => void;
};

type CategoryManagerProps = {
  title: string;
  description: string;
  categories: string[];
  inputValue: string;
  placeholder: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (categoryName: string) => void;
};

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="mb-2 block text-sm font-semibold text-zinc-100">
      {children}
    </label>
  );
}

function CategoryChip({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-2 text-sm text-zinc-200">
      <span>{label}</span>

      <button
        type="button"
        onClick={onRemove}
        className="text-zinc-500 transition hover:text-zinc-200"
        aria-label={`Eliminar categoría ${label}`}
      >
        ×
      </button>
    </div>
  );
}

function CategoryManager({
  title,
  description,
  categories,
  inputValue,
  placeholder,
  onInputChange,
  onAdd,
  onRemove,
}: CategoryManagerProps) {
  return (
    <section className="surface-card rounded-[24px] p-4 sm:p-5">
      <div>
        <h3 className="text-sm font-semibold text-zinc-100">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-zinc-400">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <CategoryChip
            key={category}
            label={category}
            onRemove={() => onRemove(category)}
          />
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => onInputChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              onAdd();
            }
          }}
          placeholder={placeholder}
          className="flex-1 rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-500 focus:border-zinc-600"
        />

        <button
          type="button"
          onClick={onAdd}
          className="shrink-0 rounded-2xl bg-zinc-100 px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-white active:scale-[0.98]"
        >
          Añadir
        </button>
      </div>
    </section>
  );
}

export default function SettingsModal({
  isOpen,
  settings,
  onClose,
  onUpdateSettings,
  onAddCategory,
  onRemoveCategory,
}: SettingsModalProps) {
  const [expenseCategoryInput, setExpenseCategoryInput] = useState("");
  const [incomeCategoryInput, setIncomeCategoryInput] = useState("");

  const currencyOptions = useMemo<{ value: Currency; label: string }[]>(
    () => [
      { value: "ARS", label: "ARS" },
      { value: "USD", label: "USD" },
      { value: "EUR", label: "EUR" },
    ],
    []
  );

  const languageOptions = useMemo<{ value: Language; label: string }[]>(
    () => [
      { value: "es", label: "Español" },
      { value: "en", label: "English" },
    ],
    []
  );

  function handleClose() {
    setExpenseCategoryInput("");
    setIncomeCategoryInput("");
    onClose();
  }

  function handleAddExpenseCategory() {
    const cleanName = expenseCategoryInput.trim();
    if (!cleanName) return;

    onAddCategory("expense", cleanName);
    setExpenseCategoryInput("");
  }

  function handleAddIncomeCategory() {
    const cleanName = incomeCategoryInput.trim();
    if (!cleanName) return;

    onAddCategory("income", cleanName);
    setIncomeCategoryInput("");
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center px-3 py-4 sm:px-6">
      <button
        type="button"
        aria-label="Cerrar configuración"
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div className="relative z-[81] w-full max-w-3xl overflow-hidden rounded-[32px] border border-zinc-800 bg-[#0b0b0f] shadow-2xl">
        <div className="max-h-[88vh] overflow-y-auto">
          <div className="border-b border-zinc-800 px-5 py-5 sm:px-6 sm:py-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-400">
                  Configuración
                </p>
                <h2 className="mt-2 text-2xl font-bold text-zinc-50">
                  Preferencias y categorías
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">
                  Las categorías que agregues acá van a aparecer al registrar
                  movimientos.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="rounded-2xl px-3 py-2 text-sm font-medium text-zinc-400 transition hover:bg-zinc-900 hover:text-zinc-100"
              >
                Cerrar
              </button>
            </div>
          </div>

          <div className="space-y-4 px-5 py-5 sm:px-6 sm:py-6">
            <section className="grid gap-4 md:grid-cols-[0.95fr_1.25fr]">
              <div className="surface-card rounded-[24px] p-4 sm:p-5">
                <FieldLabel>Moneda</FieldLabel>
                <select
                  value={settings.currency}
                  onChange={(e) =>
                    onUpdateSettings({
                      currency: e.target.value as Currency,
                    })
                  }
                  className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 outline-none transition focus:border-zinc-600"
                >
                  {currencyOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                <div className="mt-5">
                  <FieldLabel>Idioma</FieldLabel>
                  <select
                    value={settings.language}
                    onChange={(e) =>
                      onUpdateSettings({
                        language: e.target.value as Language,
                      })
                    }
                    className="w-full rounded-2xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 outline-none transition focus:border-zinc-600"
                  >
                    {languageOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <CategoryManager
                title="Categorías de gastos"
                description="Administrá las opciones disponibles al cargar egresos."
                categories={settings.expenseCategories}
                inputValue={expenseCategoryInput}
                placeholder="Nueva categoría"
                onInputChange={setExpenseCategoryInput}
                onAdd={handleAddExpenseCategory}
                onRemove={(categoryName) =>
                  onRemoveCategory("expense", categoryName)
                }
              />
            </section>

            <CategoryManager
              title="Categorías de ingresos"
              description="Definí las categorías disponibles para entradas de dinero."
              categories={settings.incomeCategories}
              inputValue={incomeCategoryInput}
              placeholder="Nueva categoría"
              onInputChange={setIncomeCategoryInput}
              onAdd={handleAddIncomeCategory}
              onRemove={(categoryName) =>
                onRemoveCategory("income", categoryName)
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}