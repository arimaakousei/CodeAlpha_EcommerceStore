import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, setCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const removeItem = (index) => {
    const updatedCart = cart.filter(
      (_, i) => i !== index
    );
    setCart(updatedCart);
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    alert("Order Placed Successfully!");

    setCart([]);
  };

  return (
    <div className="cart-container">
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <h3>No items in cart</h3>
      ) : (
        cart.map((item, index) => (
          <div
            key={index}
            className="cart-item"
          >
            <h3>{item.name}</h3>
            <h3>₹{item.price}</h3>

            <button
              className="btn"
              onClick={() =>
                removeItem(index)
              }
            >
              Remove
            </button>
          </div>
        ))
      )}

      <h2 className="total">
        Total: ₹{total}
      </h2>

      <button
        className="btn"
        onClick={placeOrder}
      >
        Place Order
      </button>
    </div>
  );
}

export default Cart;