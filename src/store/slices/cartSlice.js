import { createSlice } from "@reduxjs/toolkit";

const products = [
  { id: 1, name: "Apple", price: 1.5 },
  { id: 2, name: "Banana", price: 1.0 },
  { id: 3, name: "Milk", price: 2.2 },
  { id: 4, name: "Orange", price: 1.8 }
];

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
    products
  },
  reducers: {
    addToCart: (state, action) => {
      const p = action.payload;
      const existing = state.items.find(i => i.id === p.id);
      if (existing) existing.qty += 1;
      else state.items.push({ ...p, qty: 1 });
    },
    decrementItem: (state, action) => {
      const id = action.payload;
      const item = state.items.find(i => i.id === id);
      if (!item) return;

      if (item.qty > 1) item.qty -= 1;
      else state.items = state.items.filter(i => i.id !== id);
    },
    deleteItem: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addToCart, decrementItem, deleteItem, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
