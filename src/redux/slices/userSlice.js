

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";


// 🔐 REGISTER
export const registerUser = createAsyncThunk(
  "user/register",
  async (data) => {
    const res = await API.post("/auth/register", data);
    return res.data;
  }
);


// 🔐 LOGIN
export const loginUser = createAsyncThunk(
  "user/login",
  async (data) => {
    const res = await API.post("/auth/login", data);
    return res.data;
  }
);


// ❤️ ADD WISHLIST
export const addWishlist = createAsyncThunk(
  "user/addWishlist",
  async (id) => {
    const res = await API.post(`/wishlist/add-wishlist/${id}`);
    return res.data;
  }
);


// 📦 GET WISHLIST
export const getWishlist = createAsyncThunk(
  "user/getWishlist",
  async () => {
    const res = await API.get("/wishlist/get-wishlist"); // ✅ correct
    return res.data;
  }
);


// ❌ REMOVE WISHLIST
export const removeWishlist = createAsyncThunk(
  "user/removeWishlist",
  async (id) => {
    const res = await API.delete(`/wishlist/remove-wishlist/${id}`);
    return res.data;
  }
);


const userSlice = createSlice({
  name: "user",

  initialState: {
    user: null,
    token: localStorage.getItem("token") || null,
    wishlist: [],
    loading: false,
  },

  reducers: {
    logoutUser: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },

  extraReducers: (builder) => {

    // 🔐 LOGIN SUCCESS
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.token = action.payload.token;
      localStorage.setItem("token", action.payload.token);
    });

    // 📦 GET WISHLIST
    builder.addCase(getWishlist.fulfilled, (state, action) => {
      state.wishlist = action.payload.wishlist;
    });

    // ❤️ ADD WISHLIST (optional UI update)
    builder.addCase(addWishlist.fulfilled, (state, action) => {
      // optionally refresh or push
    });

    // ❌ REMOVE WISHLIST (UI update)
    builder.addCase(removeWishlist.fulfilled, (state, action) => {
      state.wishlist = state.wishlist.filter(
        (item) => item._id !== action.meta.arg
      );
    });
  },
});

export const { logoutUser } = userSlice.actions;

export default userSlice.reducer;