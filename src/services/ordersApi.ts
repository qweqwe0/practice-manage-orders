import { api, API_URL } from "./api";
import type { Order, OrderStatus } from "../types/order";

export function fetchOrders(): Promise<Order[]> {
  return api<Order[]>(`${API_URL}/orders`);
}

export function fetchOrderById(id: number): Promise<Order> {
  return api<Order>(`${API_URL}/orders/${id}`);
}

export function updateOrder(id: number, patch: Partial<Order>): Promise<Order> {
  return api<Order>(`${API_URL}/orders/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
}

export function setOrderStatus(id: number, status: OrderStatus) {
  return updateOrder(id, { status });
}