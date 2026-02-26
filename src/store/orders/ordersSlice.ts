import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Order } from "../../types/order";
import * as ordersApi from "../../services/ordersApi";

type OrdersState = {
  items: Order[];
  loading: boolean;
  error: string | null;
};

const initialState: OrdersState = {
  items: [],
  loading: false,
  error: null,
};

export const loadOrders = createAsyncThunk("orders/loadOrders", async () => {
  return await ordersApi.fetchOrders();
});

export const saveOrderPatch = createAsyncThunk(
  "orders/saveOrderPatch",
  async ({ id, patch }: { id: number; patch: Partial<Order> }) => {
    return await ordersApi.updateOrder(id, patch);
  }
);

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(loadOrders.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(loadOrders.fulfilled, (s, a) => {
        s.loading = false;
        s.items = a.payload;
      })
      .addCase(loadOrders.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Не удалось загрузить заказы";
      })
      .addCase(saveOrderPatch.fulfilled, (s, a) => {
        const idx = s.items.findIndex((o) => o.id === a.payload.id);
        if (idx >= 0) s.items[idx] = a.payload;
      });
  },
});

export default ordersSlice.reducer;