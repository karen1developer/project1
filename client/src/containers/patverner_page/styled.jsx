import styled from "styled-components";

export const OrdersWrapper = styled.div`
  padding: 40px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  max-width: 900px;
  margin: 60px auto;
  background: white;
  border-radius: 25px;
  box-shadow: 0 15px 60px rgba(0, 0, 0, 0.15);
`;

export const OrdersTitle = styled.h2`
  margin-bottom: 30px;
  color: #003366;
  font-weight: 700;
  font-size: 28px;
  text-align: center;
`;

export const OrderCard = styled.div`
  border: 1.5px solid #004c99;
  border-radius: 20px;
  padding: 25px;
  margin-bottom: 20px;
  background-color: #f0f5ff;
  box-shadow: 0 6px 20px rgba(0, 76, 153, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 76, 153, 0.2);
  }
`;

export const OrderHeader = styled.h3`
  margin: 0 0 15px;
  color: #004c99;
  font-weight: 700;
`;

export const OrderDetail = styled.p`
  margin: 6px 0;
  color: #003366;
  font-size: 16px;
`;

export const BackButton = styled.button`
  margin-top: 30px;
  background: linear-gradient(to right, #004c99, #0066cc);
  color: white;
  padding: 14px 28px;
  border: none;
  border-radius: 30px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  display: block;
  width: fit-content;
  transition: background 0.3s ease;

  &:hover {
    background: #003366;
  }
`;
