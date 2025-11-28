import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrementItem, deleteItem, clearCart } from "../store/slices/cartSlice";

export default function CartSummary() {
  const items = useSelector(s => s.cart.items);
  const dispatch = useDispatch();

  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  if (items.length === 0)
    return <div className="card empty">Your cart is empty.</div>;

  return (
    <div className="card">
      <h3>Your Cart</h3>
      <ul className="list">
        {items.map(i => (
          <li key={i.id} className="item-row">
            <span>{i.name} — ${i.price} × {i.qty}</span>

            <div>
              <button onClick={() => dispatch(decrementItem(i.id))}>-</button>
              <button onClick={() => dispatch(deleteItem(i.id))}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      <div className="summary">
        <p>Subtotal: ${subtotal.toFixed(2)}</p>
        <p>Tax (8%): ${tax.toFixed(2)}</p>
        <p><b>Total: ${total.toFixed(2)}</b></p>
      </div>

      <button className="clear" onClick={() => dispatch(clearCart())}>
        Clear Cart
      </button>
    </div>
  );
}
