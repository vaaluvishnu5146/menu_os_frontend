import React from "react";

export default function CheckoutPanel({ cartTotal = 0, cartSubTotal = 0 }) {
  return (
    <div className="checkout-panel">
      <div className="bill-row">
        <span>Subtotal</span>
        <span>${cartSubTotal}</span>
      </div>
      <div className="bill-row total">
        <span>Total Amount</span>
        <span>${cartTotal}</span>
      </div>
      <a href="order.html" className="place-order-btn">
        Place Order — Table 04
      </a>
    </div>
  );
}
