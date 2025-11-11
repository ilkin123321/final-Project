import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCart, removeFromCart } from "../features/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <div className="cart">
      <h2>Cart</h2>
      {status === "loading" && <p>Yüklənir...</p>}
      {items.length === 0 && <p>Cart boşdur</p>}
      {items.map(item => (
        <div key={item.id} className="cart-item">
          <p>{item.name}</p>
          <span>{item.price} AZN</span>
          <button onClick={() => dispatch(removeFromCart(item.id))}>Sil</button>
        </div>
      ))}
    </div>
  );
}

export default Cart;
