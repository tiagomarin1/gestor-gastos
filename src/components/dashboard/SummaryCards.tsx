import { Currency } from "../../types/finance";
import { formatCurrency } from "../../lib/currency";

type SummaryCardsProps = {
  incomeTotal: number;
  expenseTotal: number;
  balance: number;
  currency: Currency;
  isLoaded: boolean;
};

type RowProps = {
  title: string;
  value: number;
  currency: Currency;
  tone: "income" | "expense" | "balance";
  isLoaded: boolean;
};

function SummaryRow({
  title,
  value,
  currency,
  tone,
  isLoaded,
}: RowProps) {
  const toneStyles = {
    income: {
      dot: "bg-emerald-500",
      value: "text-emerald-300",
    },
    expense: {
      dot: "bg-red-500",
      value: "text-red-300",
    },
    balance: {
      dot: "bg-zinc-500",
      value: "text-zinc-100",
    },
  };

  const styles = toneStyles[tone];

  return (
    <div className="flex items-center justify-between gap-4 py-3">
      <div className="flex items-center gap-3">
        <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
        <span className="text-sm font-medium text-zinc-300">{title}</span>
      </div>

      {isLoaded ? (
        <span className={`text-lg font-bold ${styles.value}`}>
          {formatCurrency(value, currency)}
        </span>
      ) : (
        <div className="h-6 w-24 animate-pulse rounded-xl bg-zinc-800" />
      )}
    </div>
  );
}

type CardProps = {
  title: string;
  subtitle: string;
  value: number;
  currency: Currency;
  tone: "income" | "expense" | "balance";
  isLoaded: boolean;
};

function DesktopCard({
  title,
  subtitle,
  value,
  currency,
  tone,
  isLoaded,
}: CardProps) {
  const toneStyles = {
    income: {
      wrapper:
        "bg-gradient-to-br from-emerald-950/20 to-zinc-950 border-emerald-900/40",
      badge: "bg-emerald-950/50 text-emerald-300",
      value: "text-emerald-300",
      subtitle: "text-zinc-400",
      icon: "🟢",
    },
    expense: {
      wrapper:
        "bg-gradient-to-br from-red-950/20 to-zinc-950 border-red-900/40",
      badge: "bg-red-950/50 text-red-300",
      value: "text-red-300",
      subtitle: "text-zinc-400",
      icon: "🔴",
    },
    balance: {
      wrapper: "bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800",
      badge: "bg-zinc-800 text-zinc-300",
      value: "text-zinc-100",
      subtitle: "text-zinc-400",
      icon: "💼",
    },
  };

  const styles = toneStyles[tone];

  return (
    <article className={`surface-card rounded-[28px] p-5 sm:p-6 ${styles.wrapper}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-zinc-100">{title}</p>
          <p className={`mt-1 text-sm leading-6 ${styles.subtitle}`}>
            {subtitle}
          </p>
        </div>

        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}
        >
          {styles.icon}
        </span>
      </div>

      <div className="mt-6 min-h-[44px]">
        {isLoaded ? (
          <p className={`kpi-value text-3xl font-bold ${styles.value}`}>
            {formatCurrency(value, currency)}
          </p>
        ) : (
          <div className="space-y-2">
            <div className="h-8 w-36 animate-pulse rounded-2xl bg-zinc-800" />
            <div className="h-3 w-24 animate-pulse rounded-full bg-zinc-900" />
          </div>
        )}
      </div>
    </article>
  );
}

export default function SummaryCards({
  incomeTotal,
  expenseTotal,
  balance,
  currency,
  isLoaded,
}: SummaryCardsProps) {
  return (
    <>
      <section className="surface-card rounded-[24px] p-4 md:hidden">
        <div className="mb-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Resumen mensual
          </p>
        </div>

        <SummaryRow
          title="Ingresos"
          value={incomeTotal}
          currency={currency}
          tone="income"
          isLoaded={isLoaded}
        />
        <div className="border-t border-zinc-800" />

        <SummaryRow
          title="Gastos"
          value={expenseTotal}
          currency={currency}
          tone="expense"
          isLoaded={isLoaded}
        />
        <div className="border-t border-zinc-800" />

        <SummaryRow
          title="Saldo"
          value={balance}
          currency={currency}
          tone="balance"
          isLoaded={isLoaded}
        />
      </section>

      <section className="hidden grid-cols-1 gap-4 md:grid xl:grid-cols-3">
        <DesktopCard
          title="Ingresos"
          subtitle="Todo lo que entró en el mes"
          value={incomeTotal}
          currency={currency}
          tone="income"
          isLoaded={isLoaded}
        />

        <DesktopCard
          title="Gastos"
          subtitle="Todo lo que salió en el mes"
          value={expenseTotal}
          currency={currency}
          tone="expense"
          isLoaded={isLoaded}
        />

        <DesktopCard
          title="Saldo disponible"
          subtitle="Lo que te queda al cierre actual"
          value={balance}
          currency={currency}
          tone="balance"
          isLoaded={isLoaded}
        />
      </section>
    </>
  );
}