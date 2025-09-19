import { configureStore } from "@reduxjs/toolkit";
import Productlist from "../Redux data/Slices/Product";
import { CartSlice } from "../Redux data/Slices/CartSlice";
import authReducer from "../Redux data/Slices/Auth"

export const store = configureStore({
  reducer: {
    products: Productlist.reducer,
    cart: CartSlice.reducer,
    auth: authReducer, 
  },
});
