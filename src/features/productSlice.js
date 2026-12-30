import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API_URL = "http://localhost:7000/api/boat";

export const createProduct = createAsyncThunk(
  "product/create",
  async (product, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      if (!token) return rejectWithValue("Сначала войдите в аккаунт");
      const response = await fetch(`${API_URL}/addboat`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: product
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Не удалось добавить лодку");
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: { loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  }
});

export default productSlice.reducer;
