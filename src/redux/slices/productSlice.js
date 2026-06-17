

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../services/api";

// ADD PRODUCT
export const addProduct = createAsyncThunk(
  "product/addProduct",
  async (data, { rejectWithValue }) => {
    try {
      const res = await API.post(
        "/admin/product/add",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      return res.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data
      );
    }
  }
);

export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (id) => {
    await API.delete(`/admin/product/delete/${id}`);
    return id;
  },
);

// GET ALL PRODUCTS
export const getProducts = createAsyncThunk(
  "product/getProducts",
  async () => {
    const res = await API.get("/admin/all_products");
    return res.data;
  }
);

export const updateProduct = createAsyncThunk(
  "product/updateProduct",
  async ({ id, data }) => {
    const res = await API.put(
      `/admin/product/update/${id}`,
      data
    );

    return res.data.product;
  }
);

const productSlice = createSlice({
  name: "product",

  initialState: {
    products: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.loading = true;
    });

    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.products = action.payload.products;
    });

    builder.addCase(getProducts.rejected, (state) => {
      state.loading = false;
    });

    // ADD PRODUCT PENDING
    builder.addCase(addProduct.pending, (state) => {
      state.loading = true;
    });

    // ADD PRODUCT SUCCESS
    builder.addCase(addProduct.fulfilled, (state, action) => {
      state.loading = false;
      state.products.push(action.payload.product);
    });

    // ADD PRODUCT ERROR
    builder.addCase(addProduct.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload?.message;
    });

    // UPDATE PRODUCT
    builder.addCase(updateProduct.fulfilled, (state, action) => {
      const index = state.products.findIndex(
        (p) => p._id === action.payload._id
      );

      if (index !== -1) {
        state.products[index] = action.payload;
      }
    });

    // DELETE PRODUCT
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.products = state.products.filter(
        (p) => p._id !== action.payload
      );
    });
  },
});

export default productSlice.reducer;