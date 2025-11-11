import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 🔹 1. MockAPI-dən məhsulları çəkmək üçün thunk
export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await axios.get("https://mockapi.io/projects/68fd030896f6ff19b9f6fa24"); // <-- BURANI DƏYİŞ
  return response.data;
});

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    // 🔹 2. Section-lardan əlavə məhsul gələndə bunu Redux-a yazırıq
    addProductsFromSection: (state, action) => {
      const newItems = action.payload;
      // təkrar məhsulların qarşısını almaq üçün yoxlayırıq
      const existingIds = new Set(state.items.map((p) => p.id));
      const uniqueItems = newItems.filter((p) => !existingIds.has(p.id));
      state.items.push(...uniqueItems);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { addProductsFromSection } = productsSlice.actions;
export default productsSlice.reducer;