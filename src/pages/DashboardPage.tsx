import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { loadOrders } from "../store/orders/ordersSlice";
import { Skeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const MONTHS_RU = ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"];

type TooltipProps = {
  active?: boolean;
  payload?: Array<{ value?: number }>;
  label?: string;
};

function RevenueTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  const value = Number(payload[0].value ?? 0);
  const formatted = `${value.toLocaleString("ru-RU")} ₽`;

  return (
    <div className="rounded-xl border border-black/10 bg-white px-3 py-2 shadow-sm">
      <div className="text-xs text-black/60">{label}</div>
      <div className="text-sm font-semibold">Выручка: {formatted}</div>
    </div>
  );
}

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.orders);

  useEffect(() => {
    if (!items.length) dispatch(loadOrders());
  }, [dispatch, items.length]);

 
  const completed = useMemo(
    () => items.filter((o) => o.status === "Завершен"),
    [items]
  );

  const activeClientsCount = useMemo(() => {
    const active = items.filter((o) => o.status === "Новый" || o.status === "В работе");
    return new Set(active.map((o) => o.clientName)).size;
  }, [items]);

  const stats = useMemo(() => {
    const totalOrders = items.length; // все статусы
    const revenue = completed.reduce((sum, o) => sum + o.total, 0); 
    return { totalOrders, revenue, activeClients: activeClientsCount };
  }, [items, completed, activeClientsCount]);

  const chartData = useMemo(() => {
    const revenueByMonth = new Array<number>(12).fill(0);

    for (const o of completed) {
      const d = new Date(o.createdAt); // YYYY-MM-DD
      const m = d.getMonth(); // 0..11
      revenueByMonth[m] += o.total;
    }

    return MONTHS_RU.map((month, i) => ({
      month,
      revenue: revenueByMonth[i],
    }));
  }, [completed]);

  const hasAnyRevenue = useMemo(() => chartData.some((p) => p.revenue > 0), [chartData]);

  return (
    <div className="space-y-4 min-w-0">
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-sm text-black/60">Всего заказов</div>
          <div className="mt-2 text-2xl font-semibold">
            {loading ? <Skeleton className="h-8 w-20" /> : stats.totalOrders}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-sm text-black/60">Выручка (завершённые)</div>
          <div className="mt-2 text-2xl font-semibold">
            {loading ? (
              <Skeleton className="h-8 w-32" />
            ) : (
              `${stats.revenue.toLocaleString("ru-RU")} ₽`
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm">
          <div className="text-sm text-black/60">Активные клиенты</div>
          <div className="mt-2 text-2xl font-semibold">
            {loading ? <Skeleton className="h-8 w-20" /> : stats.activeClients}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm min-w-0">
        <div className="text-lg font-semibold">Выручка по месяцам (завершённые)</div>

        <div className="mt-4 h-72 min-w-0">
          {loading ? (
            <Skeleton className="h-full w-full" />
          ) : !hasAnyRevenue ? (
            <EmptyState
              title="Нет завершённых заказов"
              desc="Добавьте заказы со статусом «Завершен», чтобы построить график выручки."
            />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip content={<RevenueTooltip />} />
                <Line type="monotone" dataKey="revenue" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}