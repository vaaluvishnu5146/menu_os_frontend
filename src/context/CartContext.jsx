import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext({
  cartItems: [],
  addToCart: (item) => {},
  updateCart: () => {},
  totalCartQuantity: 0,
  cartSubTotal: 0,
  cartTotal: 0,
});

export const useCart = () => useContext(CartContext);

function CartContextProvider({ children = {} }) {
  const [cartItems, setItems] = useState([]);
  const totalCartQuantity = cartItems.reduce((a, b) => a + b.quantity, 0);
  const cartSubTotal = cartItems.reduce(
    (a, b) => a + b.quantity * b.item_price,
    0
  );
  const cartTotal = cartSubTotal + (cartSubTotal / 100) * 18;

  function addToCart(item = {}) {
    const cartCopy = [...cartItems];
    cartCopy.push({ ...item, quantity: 1 });
    setItems(cartCopy);
  }

  function updateCart(type = "", id = "") {
    const cartCopy = cartItems
      .map((_d) => {
        if (_d._id == id) {
          type === "inc" ? (_d.quantity += 1) : (_d.quantity -= 1);
        }
        return _d;
      })
      .filter((_d) => _d.quantity > 0);
    setItems(cartCopy);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateCart,
        totalCartQuantity,
        cartTotal,
        cartSubTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartContextProvider;
