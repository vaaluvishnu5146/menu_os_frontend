import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router";

export default function CartCta() {
  const { totalCartQuantity, cartSubTotal } = useCart();
  const navigator = useNavigate();

  return (
    <div className="home-footer">
      <a className="floating-cart-bar" onClick={() => navigator("/cart")}>
        <div className="cart-info-text">
          <span className="cart-count">{totalCartQuantity} ITEMS ADDED</span>
          <span className="cart-total">
            ${cartSubTotal}
            <span
              style={{ fontSize: "11px", fontWeight: 400, color: "#aeaeae" }}
            >
              + taxes
            </span>
          </span>
        </div>
        <div className="view-cart-link">
          View Cart
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2.5"
              d="M9 5l7 7-7 7"
            ></path>
          </svg>
        </div>
      </a>
    </div>
  );
}
