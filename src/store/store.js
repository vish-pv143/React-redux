import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import todoReducer from "./slices/todoSlice";

export default configureStore({
  reducer: {
    cart: cartReducer,
    todo: todoReducer,
  },
});
