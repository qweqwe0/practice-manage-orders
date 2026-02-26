import type { OrderStatus } from "../../types/order";

const styles: Record<OrderStatus, string> = {
  "Новый": "bg-blue-50 text-blue-700 border-blue-200",
  "В работе": "bg-amber-50 text-amber-800 border-amber-200",
  "Завершен": "bg-emerald-50 text-emerald-700 border-emerald-200",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}