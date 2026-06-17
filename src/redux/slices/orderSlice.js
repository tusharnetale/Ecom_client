
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

//  BUY PRODUCT
export const buyProduct = createAsyncThunk(
  "order/buy",
  async ({ productId, quantity }) => {
    const res = await API.post(`/orders/buy/${productId}`, {
      quantity,
    });
    return res.data;
  }
);

//  GET ORDERS
export const getOrders = createAsyncThunk(
  "order/getOrders",
  async () => {
    const res = await API.get("/orders/my-orders");
    return res.data;
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState: {
    orders: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getOrders.fulfilled, (state, action) => {
      state.orders = action.payload.orders;
    });
  },
});

export default orderSlice.reducer;