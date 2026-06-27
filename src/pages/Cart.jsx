import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { state, dispatch } = useContext(CartContext);

  return (
    <div className="container">
      <h1>Shopping Cart</h1>

      {state.cart.length === 0 ? (
        <h3>Your cart is empty.</h3>
      ) : (
        state.cart.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              margin: "20px 0",
              padding: "20px",
            }}
          >
            <h3>{item.title}</h3>

            <p>₹ {Math.round(item.price * 85)}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE_FROM_CART",
                  payload: item.id,
                })
              }
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;