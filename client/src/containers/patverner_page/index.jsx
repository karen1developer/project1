import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  OrdersWrapper,
  OrdersTitle,
  OrderCard,
  OrderHeader,
  OrderDetail,
  BackButton,
} from "./styled";

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/sign-in");
        return;
      }

      try {
        const res = await axios.get("http://localhost:3001/orders/customer", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setOrders(res.data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [navigate]);

  if (loading) return <div>Բեռնվում է...</div>;

  return (
    <OrdersWrapper>
      <OrdersTitle>Իմ Պատվերները</OrdersTitle>

      {orders.length === 0 ? (
        <p>Դուք դեռ պատվերներ չունեք։</p>
      ) : (
        orders.map((order) => (
          <OrderCard key={order._id}>
            <OrderHeader>Պատվեր #{order._id}</OrderHeader>
            <OrderDetail>Ամսաթիվ: {new Date(order.date).toLocaleDateString()}</OrderDetail>
            <OrderDetail>Կարգավիճակ: {order.status}</OrderDetail>
            <OrderDetail>Ընդհանուր գումար: {order.total} Դրամ</OrderDetail>
          </OrderCard>
        ))
      )}

      <BackButton onClick={() => navigate(-1)}>← Վերադառնալ</BackButton>
    </OrdersWrapper>
  );
};
