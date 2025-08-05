import styled from "styled-components";

export const CartWrapper = styled.div`
  max-width: 700px;
  margin: 60px auto;
  padding: 30px;
  border-radius: 20px;
  background: linear-gradient(to right, #f4fff6, #ffffff);
  box-shadow: 0 15px 40px rgba(0, 128, 0, 0.08);
  font-family: 'Segoe UI', sans-serif;

  @media (max-width: 768px) {
    padding: 20px;
    margin: 40px 15px;
  }
`;

export const CartTitle = styled.h2`
  text-align: center;
  font-size: 30px;
  margin-bottom: 30px;
  color: #2e7d32;
`;

export const ProductItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid #d0e8d0;
  gap: 20px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const ProductImage = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
`;

export const ProductName = styled.p`
  font-size: 18px;
  font-weight: 600;
  color: #004d40;
`;

export const ProductPrice = styled.p`
  font-size: 16px;
  color: #388e3c;
  font-weight: 500;
`;

export const Quantity = styled.p`
  color: #555;
  font-size: 15px;
`;

export const QuantityWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const QuantityButton = styled.button`
  padding: 6px 14px;
  font-size: 16px;
  border: none;
  background-color: #e0f2f1;
  color: #004d40;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.2s;

  &:hover {
    background-color: #b2dfdb;
  }
`;

export const RemoveButton = styled.button`
  background-color: #e53935;
  border: none;
  padding: 8px 14px;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;

  &:hover {
    background-color: #c62828;
  }
`;

export const Total = styled.h3`
  text-align: right;
  font-size: 22px;
  margin-top: 40px;
  color: #1b5e20;
`;

export const Patvirel = styled.button`
  margin: 30px auto 0;
  display: block;
  background: linear-gradient(to right, #43a047, #66bb6a);
  color: white;
  padding: 14px 35px;
  font-size: 18px;
  font-weight: 600;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(67, 160, 71, 0.2);

  &:hover {
    background-color: #388e3c;
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(56, 142, 60, 0.25);
  }

  &:active {
    background-color: #2e7d32;
    transform: translateY(0);
    box-shadow: 0 4px 12px rgba(56, 142, 60, 0.2);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 12px 0;
    font-size: 16px;
  }
`;
