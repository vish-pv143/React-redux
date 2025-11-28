import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";

export default function ProductList() {
  const products = useSelector(s => s.cart.products);
  const dispatch = useDispatch();

  return (
    <div className="card">
      <h3>Products</h3>
      <ul className="list">
        {products.map(p => (
          <li key={p.id} className="item">
            <span>{p.name} — ${p.price.toFixed(2)}</span>
            <button onClick={() => dispatch(addToCart(p))}>Add</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
