import React from "react";
import { useCart } from "../context/CartContext";

export default function ItemHome({ item = {} }) {
  const { cartItems, addToCart, updateCart } = useCart();

  const matchingCartItem = cartItems.find((_d) => _d._id == item._id);

  return (
    <div className="menu-item">
      <div className="item-details">
        <div className="item-tags">
          <div className={item.is_veg ? "tag-veg" : "tag-nonveg"}></div>
        </div>
        <div className="item-title">{item.item_name}</div>
        <div className="item-description">{item.item_description}</div>
        <div className="item-price">${item.item_price}</div>
      </div>
      <div class="item-action-container">
        <img
          src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><rect width='100%' height='100%' fill='%23F1F1F1'/><text x='50%27 y='50%27 font-family='sans-serif' font-size='10' fill='%23999' text-anchor='middle'>Avocado Toast</text></svg>"
          class="item-image"
          alt="Avocado Toast"
        />
        <div class="quantity-counter">
          <span class="qty-action" onClick={() => updateCart("dec", item._id)}>
            −
          </span>
          <span>{matchingCartItem?.quantity}</span>
          <span class="qty-action" onClick={() => updateCart("inc", item._id)}>
            +
          </span>
        </div>
        {!matchingCartItem && (
          <div class="quantity-counter" onClick={() => addToCart(item)}>
            <span class="qty-action">Add</span>
            <span>+</span>
          </div>
        )}
      </div>
    </div>
  );
}
