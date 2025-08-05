import { useEffect, useState } from "react";
import axios from "axios";
import {
  SalesWrapper,
  SaleCard,
  ProductName,
  Detail,
  Message,
} from "./styled";

export const Sales = () => {
  const [sales, setSales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const fetchSales = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("Մուտք գործելը պարտադիր է։");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get("http://localhost:3001/seller/sales", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setSales(res.data);
    } catch (error) {
      console.error(error);
      setMsg("❌ Սխալ տեղի ունեցավ վաճառքների բեռնումիս։");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchSales();
  }, []);

  return (
    <SalesWrapper>
      <h2>Վաճառքի պատմություն</h2>

      {loading && <Message>Բեռնում է...</Message>}
      {msg && <Message error={msg.includes("❌")}>{msg}</Message>}

      {!loading && sales.length === 0 && (
        <Message>Դուք դեռ վաճառք չունեք։</Message>
      )}

      {sales.map((sale) => (
        <SaleCard key={sale._id}>
          <ProductName>{sale.productName}</ProductName>
          <Detail>Քանակ: {sale.quantity}</Detail>
          <Detail>Գինը՝ {sale.unitPrice} դրամ</Detail>
          <Detail>Ընդհանուր՝ <strong>{sale.totalPrice} դրամ</strong></Detail>
          <Detail>Գնորդ՝ {sale.buyerName} ({sale.buyerEmail})</Detail>
          <Detail>Ամսաթիվ՝ {new Date(sale.date).toLocaleDateString()}</Detail>
        </SaleCard>
      ))}
    </SalesWrapper>
  );
};
