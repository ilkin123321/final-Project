import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// API endpoint
const CART_API = "https://mockapi.io/api/v1/cart"; // <-- dəyişdir

// 1. Cart data fetch
export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const res = await axios.get(CART_API);
  return res.data;
});

// 2. Add to cart
export const addToCart = createAsyncThunk("cart/addToCart", async (product) => {
  const res = await axios.post(CART_API, product);
  return res.data;
});

// 3. Delete from cart
export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (id) => {
  await axios.delete(`${CART_API}/${id}`);
  return id;
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => { state.status = "loading"; })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = state.items.filter(item => item.id !== action.payload);
      });
  },
});

export default cartSlice.reducer;
