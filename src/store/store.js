import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice";
import productSlice from "../features/productSlice";
import productsReducer from "../features/productsSlice";
import categoriesReducer from "../features/categorySlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productSlice,
    products: productsReducer,
    categories: categoriesReducer
  }
});
