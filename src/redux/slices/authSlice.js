

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

export const loginAdmin = createAsyncThunk(
  "auth/loginAdmin",
  async (data) => {
    const res = await API.post("/auth/login", data);
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(loginAdmin.fulfilled, (state, action) => {
      state.token = action.payload.token;
      localStorage.setItem("token", action.payload.token);
    });
  },
});

export default authSlice.reducer;