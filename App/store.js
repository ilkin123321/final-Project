import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../features/productsSlice";
import cartReducer from "../features/cartSlice";
import wishlistReducer from "../features/wishlistSlice";
export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart:cartReducer,
    wishlist: wishlistReducer,
  },
});