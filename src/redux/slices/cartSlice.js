import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    total: 0,
  },

  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const exist = state.items.find((i) => i._id === item._id);

      if (exist) {
        exist.quantity += 1;
      } else {
        state.items.push({ ...item, quantity: 1 });
      }

      //  total calculate
      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    increaseQty: (state, action) => {
      const item = state.items.find(i => i._id === action.payload);
      item.quantity++;

      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    decreaseQty: (state, action) => {
      const item = state.items.find(i => i._id === action.payload);

      if (item.quantity > 1) {
        item.quantity--;
      }

      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(i => i._id !== action.payload);

      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    }
  },
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeItem,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;