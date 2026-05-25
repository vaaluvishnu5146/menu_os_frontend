import React from "react";

export default function ItemCart({ data = {}, updateCart = () => {} }) {
  return (
    <div className="cart-item">
      <div className="item-meta">
        <div className="item-name">{data.item_name}</div>
        <div className="item-price-calc">
          ${data.item_price * data.quantity} (${data.item_price} &times;
          {data.quantity})
        </div>
        <div className="item-instructions">Extra feta cheese</div>
      </div>
      <div className="inline-counter">
        <span className="qty-btn" onClick={() => updateCart("dec", data._id)}>
          −
        </span>
        <span>{data.quantity}</span>
        <span className="qty-btn" onClick={() => updateCart("inc", data._id)}>
          +
        </span>
      </div>
    </div>
  );
}
