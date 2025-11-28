import React from "react";
import ProductList from "../ui/ProductList";
import CartSummary from "../ui/CartSummary";

export default function CartPage() {
  return (
    <div>
      <h2>Shopping Cart</h2>
      <div className="grid">
        <ProductList />
        <CartSummary />
      </div>
    </div>
  );
}
