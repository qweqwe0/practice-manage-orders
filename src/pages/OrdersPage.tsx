import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { loadOrders } from "../store/orders/ordersSlice";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { Skeleton } from "../components/ui/Skeleton";
import { EmptyState } from "../components/ui/EmptyState";
import { useOrdersQuery } from "../hooks/useOrdersQuery";
import type { OrderStatus } from "../types/order";
import { StatusBadge } from "../components/ui/StatusBadge";

const statuses: Array<OrderStatus | "Все"> = ["Все", "Новый", "В работе", "Завершен"];

export function OrdersPage() {
  const dispatch = useAppDispatch();
  const nav = useNavigate();
  const { items, loading, error } = useAppSelector((s) => s.orders);

  useEffect(() => {
    dispatch(loadOrders());
  }, [dispatch]);

  const q = useOrdersQuery(items);

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm min-w-0">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xl font-semibold">Заказы</div>
          <div className="text-sm text-black/60">Найдено: {q.filteredCount}</div>
        </div>

        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <div className="flex gap-2 flex-wrap">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => {
                  q.setStatus(s);
                  q.setPage(1);
                }}
                className={`rounded-xl px-3 py-2 text-sm border transition ${
                  q.status === s ? "bg-black text-white border-black" : "border-black/10 hover:bg-black/5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <Input
              placeholder="Поиск по имени клиента…"
              value={q.search}
              onChange={(e) => {
                q.setSearch(e.target.value);
                q.setPage(1);
              }}
            />
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}. Проверьте, запущен ли json-server на порту 4000.
        </div>
      )}

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-black/60">
            <tr className="border-b border-black/10">
              <th className="py-3 pr-3">ID</th>
              <th className="py-3 pr-3">Клиент</th>
              <th className="py-3 pr-3">Статус</th>
              <th className="py-3 pr-3">Сумма</th>
              <th className="py-3 pr-3">Дата</th>
            </tr>
          </thead>

          <tbody>
            {loading &&
              Array.from({ length: 6 }).map((_, i) => (
                <tr key={i} className="border-b border-black/5">
                  <td className="py-3 pr-3"><Skeleton className="h-4 w-10" /></td>
                  <td className="py-3 pr-3"><Skeleton className="h-4 w-44" /></td>
                  <td className="py-3 pr-3"><Skeleton className="h-6 w-24" /></td>
                  <td className="py-3 pr-3"><Skeleton className="h-4 w-24" /></td>
                  <td className="py-3 pr-3"><Skeleton className="h-4 w-24" /></td>
                </tr>
              ))}

            {!loading && q.paged.length === 0 && (
              <tr>
                <td colSpan={5} className="py-6">
                  <EmptyState title="Ничего не найдено" desc="Попробуйте изменить фильтр или запрос." />
                </td>
              </tr>
            )}

            {!loading &&
              q.paged.map((o) => (
                <tr
                  key={o.id}
                  onClick={() => nav(`/orders/${o.id}`)}
                  className="border-b border-black/5 cursor-pointer hover:bg-black/5 transition"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") nav(`/orders/${o.id}`);
                  }}
                >
                  <td className="py-3 pr-3">{o.id}</td>
                  <td className="py-3 pr-3 font-medium">{o.clientName}</td>
                  <td className="py-3 pr-3">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="py-3 pr-3">{o.total.toLocaleString("ru-RU")} ₽</td>
                  <td className="py-3 pr-3">{o.createdAt}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm text-black/60">
          Страница {q.page} из {q.totalPages}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={() => q.setPage(Math.max(1, q.page - 1))} disabled={q.page === 1}>
            Назад
          </Button>
          <Button
            variant="ghost"
            onClick={() => q.setPage(Math.min(q.totalPages, q.page + 1))}
            disabled={q.page === q.totalPages}
          >
            Вперёд
          </Button>
        </div>
      </div>
    </div>
  );
}