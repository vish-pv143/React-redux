import React from "react";
import { Link, Routes, Route } from "react-router-dom";
import CartPage from "./pages/CartPage";
import TodoPage from "./pages/TodoPage";

export default function App() {
  return (
    <div>
      <header className="header">
        <h2>Shopping Cart & To-Do App</h2>
        <nav>
          <Link to="/">Shopping Cart</Link>
          <Link to="/todo">To-Do App</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<CartPage />} />
          <Route path="/todo" element={<TodoPage />} />
        </Routes>
      </main>
    </div>
  );
}
