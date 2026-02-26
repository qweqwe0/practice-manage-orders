import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { loadOrders, saveOrderPatch } from "../store/orders/ordersSlice";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { Spinner } from "../components/ui/Spinner";
import type { OrderStatus } from "../types/order";
import { StatusBadge } from "../components/ui/StatusBadge";

const statuses: OrderStatus[] = ["Новый", "В работе", "Завершен"];

export function OrderDetailsPage() {
  const { id } = useParams();
  const orderId = Number(id);
  const dispatch = useAppDispatch();
  const { items, loading, error } = useAppSelector((s) => s.orders);

  useEffect(() => {
    if (!items.length) dispatch(loadOrders());
  }, [dispatch, items.length]);

  const order = useMemo(() => items.find((o) => o.id === orderId), [items, orderId]);

  const [clientName, setClientName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<OrderStatus>("Новый");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    if (!order) return;
    setClientName(order.clientName);
    setEmail(order.email ?? "");
    setStatus(order.status);
  }, [order]);

  async function onSave() {
    if (!order) return;
    setSaving(true);
    setSaveError(null);
    try {
      await dispatch(
        saveOrderPatch({
          id: order.id,
          patch: { clientName: clientName.trim(), email: email.trim(), status },
        })
      ).unwrap();
    } catch (e: any) {
      setSaveError(e?.message ?? "Не удалось сохранить изменения");
    } finally {
      setSaving(false);
    }
  }

  if (error) {
    return (
      <div className="rounded-2xl bg-white p-4 shadow-sm">
        <div className="text-red-700">{error}</div>
        <div className="mt-3">
          <Link to="/orders"><Button variant="ghost">Назад к списку</Button></Link>
        </div>
      </div>
    );
  }

  if (loading && !order) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm flex items-center gap-3">
        <Spinner />
        <div>Загрузка заказа…</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <div className="text-lg font-semibold">Заказ не найден</div>
        <div className="mt-3">
          <Link to="/orders"><Button variant="ghost">Назад к списку</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm min-w-0">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-black/60">Заказ #{order.id}</div>
          <div className="mt-1 flex items-center gap-3">
            <div className="text-xl font-semibold">{order.clientName}</div>
            <StatusBadge status={status} />
          </div>
        </div>
        <Link to="/orders"><Button variant="ghost">К списку</Button></Link>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <Input label="Имя клиента" value={clientName} onChange={(e) => setClientName(e.target.value)} />
        <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="optional" />

        <div className="md:col-span-2">
          <div className="mb-1 text-sm text-black/70">Статус</div>
          <div className="flex gap-2 flex-wrap">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`rounded-xl px-3 py-2 text-sm border transition ${
                  status === s ? "bg-black text-white border-black" : "border-black/10 hover:bg-black/5"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {saveError && (
        <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {saveError}
        </div>
      )}

      <div className="mt-5 flex items-center gap-3">
        <Button onClick={onSave} disabled={saving}>
          {saving ? "Сохранение…" : "Сохранить"}
        </Button>
        {saving && <Spinner />}
      </div>
    </div>
  );
}