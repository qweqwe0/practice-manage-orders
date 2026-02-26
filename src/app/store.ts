import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../store/auth/authSlice";
import ordersReducer from "../store/orders/ordersSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;