export type OrderStatus = "Новый" | "В работе" | "Завершен";

export type Order = {
  id: number;
  clientName: string;
  status: OrderStatus;
  total: number;
  items: number;
  createdAt: string;
  email?: string;
};