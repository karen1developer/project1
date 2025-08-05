import { useState, useEffect } from "react";
import axios from "axios";
import {
  CartWrapper,
  CartTitle,
  ProductItem,
  ProductName,
  ProductPrice,
  Quantity,
  Total,
  RemoveButton,
  ProductImage,
  QuantityButton,
  QuantityWrapper,
  Patvirel,
} from "./styled";

export const Basket = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loadingOrder, setLoadingOrder] = useState(false); // optional loading state
  const [orderMessage, setOrderMessage] = useState(null);  // success or error message

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3001/customer/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCart(res.data.cart);
      setOrderMessage(null);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  const updateQuantity = async (productId, action) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.patch(
        "http://localhost:3001/customer/cart/update-quantity",
        { productId, action },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart(res.data.cart);
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:3001/customer/cart/remove",
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart(res.data.cart);
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) {
      setOrderMessage("Զամբյուղը դատարկ է։ Պատվեր հնարավոր չէ կատարել։");
      return;
    }
    setLoadingOrder(true);
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:3001/customer/order",
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setOrderMessage(res.data.message || "Պատվերը հաջողությամբ կատարվեց։");
      fetchCart();
    } catch (err) {
      console.error("Error placing order:", err);
      setOrderMessage(
        err.response?.data?.message || "Պատվերի կատարումը ձախողվեց։"
      );
    } finally {
      setLoadingOrder(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  useEffect(() => {
    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(totalAmount);
  }, [cart]);

  return (
    <CartWrapper>
      <CartTitle>🛒 Զամբյուղ</CartTitle>
      {cart.length === 0 ? (
        <p>Զամբյուղը դատարկ է։</p>
      ) : (
        cart.map((item) => (
          <ProductItem key={item.productId}>
            <ProductImage
              src={`http://localhost:3001/${item.image}`}
              alt={item.name}
            />
            <ProductName>{item.name}</ProductName>
            <QuantityWrapper>
              <QuantityButton
                onClick={() => updateQuantity(item.productId, "decrease")}
                disabled={item.quantity <= 1}
              >
                -
              </QuantityButton>

              <Quantity>Քանակ: {item.quantity}</Quantity>
              <QuantityButton
                onClick={() => updateQuantity(item.productId, "increase")}
              >
                +
              </QuantityButton>
            </QuantityWrapper>
            <ProductPrice>Գին: {item.price} ֏</ProductPrice>
            <RemoveButton onClick={() => removeFromCart(item.productId)}>
              Հեռացնել
            </RemoveButton>
          </ProductItem>
        ))
      )}

      <Patvirel
        onClick={placeOrder}
        disabled={loadingOrder || cart.length === 0}
        style={{ cursor: loadingOrder || cart.length === 0 ? "not-allowed" : "pointer" }}
      >
        {loadingOrder ? "Պատվիրում..." : "Պատվիրել"}
      </Patvirel>

      {orderMessage && <p style={{ marginTop: "10px", color: "green" }}>{orderMessage}</p>}

      <Total>Ընդհանուր գումար: {total} ֏</Total>
    </CartWrapper>
  );
};
