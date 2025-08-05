import { useEffect, useState } from "react";
import axios from "axios";
import styled from "styled-components";

const Wrapper = styled.div` padding: 20px; `;
const OrderCard = styled.div`
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  background: #f9f9f9;
`;
const Field = styled.div` margin-bottom: 6px; `;
const Title = styled.h2` margin-bottom: 20px; `;
const ButtonGroup = styled.div` margin-top: 12px; display: flex; gap: 10px; `;
const Button = styled.button`
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background-color: ${({ danger }) => (danger ? "#e74c3c" : "#27ae60")};
  color: white;
`;

export const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:3001/seller/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error("Error fetching seller orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const admitOrder = async (index) => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(`http://localhost:3001/seller/orders/${index}/admit`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders(); // Refresh list
    } catch (err) {
      console.error("Error admitting order:", err);
    }
  };

  const deleteOrder = async (index) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`http://localhost:3001/seller/orders/${index}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders();
    } catch (err) {
      console.error("Error deleting order:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <Wrapper>
      <Title>📦 Պատվերներ</Title>
      {loading ? (
        <p>Բեռնվում է...</p>
      ) : orders.length === 0 ? (
        <p>Պատվերներ չկան։</p>
      ) : (
        orders.map((order, index) => (
          <OrderCard key={index}>
            <Field><strong>Ապրանք:</strong> {order.productName}</Field>
            <Field><strong>Քանակ:</strong> {order.quantity}</Field>
            <Field><strong>Գին մեկի համար:</strong> {order.unitPrice} ֏</Field>
            <Field><strong>Ընդհանուր:</strong> {order.totalPrice} ֏</Field>
            <Field><strong>Գնորդի Անուն:</strong> {order.buyerName}</Field>
            <Field><strong>Էլ․ հասցե:</strong> {order.buyerEmail}</Field>
            <Field><strong>հեռ․ համար:</strong> {order.buyerPhone}</Field>
            <Field><strong>Ամսաթիվ:</strong> {new Date(order.date).toLocaleString()}</Field>

            <ButtonGroup>
              <Button onClick={() => admitOrder(index)}>✅ Հաստատել</Button>
              <Button danger onClick={() => deleteOrder(index)}>🗑️ Ջնջել</Button>
            </ButtonGroup>
          </OrderCard>
        ))
      )}
    </Wrapper>
  );
};
