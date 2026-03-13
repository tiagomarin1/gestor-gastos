const CATEGORY_ICONS: Record<string, string> = {
  comida: "🍽️",
  transporte: "🚌",
  salidas: "🎉",
  suscripciones: "💳",
  deporte: "🏋️",
  ropa: "👕",
  tecnología: "💻",
  compras: "🛍️",
  general: "🧾",
  sueldo: "💼",
  transferencia: "🏦",
  ventas: "📈",
  ahorros: "🐷",
  otros: "✨",
};

export function getCategoryIcon(category: string): string {
  return CATEGORY_ICONS[category.trim().toLowerCase()] ?? "🏷️";
}