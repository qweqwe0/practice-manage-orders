import { useMemo, useState } from "react";
import type { Order, OrderStatus } from "../types/order";
import { useDebounce } from "./useDebounce";

export function useOrdersQuery(orders: Order[]) {
  const [status, setStatus] = useState<OrderStatus | "Все">("Все");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    let list = orders;

    if (status !== "Все") list = list.filter((o) => o.status === status);

    const q = debouncedSearch.trim().toLowerCase();
    if (q) list = list.filter((o) => o.clientName.toLowerCase().includes(q));

    return list;
  }, [orders, status, debouncedSearch]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const paged = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  return {
    status, setStatus,
    search, setSearch,
    page: safePage, setPage,
    pageSize,
    totalPages,
    filteredCount: filtered.length,
    paged,
  };
}