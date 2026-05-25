import React from "react";
import "../assets/css/cart.css";
import CheckoutPanel from "../components/CheckoutPanel";
import ItemCart from "../element/ItemCart";
import AddNote from "../element/AddNote";
import CartHeader from "../components/CartHeader";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cartItems = [], updateCart, cartTotal, cartSubTotal } = useCart();
  return (
    <div className="phone-container">
      <CartHeader />
      <main className="cart-items-section">
        {cartItems.map((_d, i) => (
          <ItemCart data={_d} updateCart={updateCart} />
        ))}

        <AddNote />
      </main>
      <CheckoutPanel cartTotal={cartTotal} cartSubTotal={cartSubTotal} />
    </div>
  );
}
