import styled from "styled-components";

export const PageWrapper = styled.div`
  background-color: white;
  color: #003366;
  padding: 50px 20px;
  margin: 100px auto;
  max-width: 1000px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const ProductContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  max-width: 400px;
  height: auto;
  border-radius: 20px;
  box-shadow: 0 8px 30px rgba(0, 76, 153, 0.15);
  object-fit: cover;
`;

export const ProductDetails = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ProductName = styled.h1`
  font-size: 32px;
  margin-bottom: 10px;
  font-weight: 700;
  color: #004c99;
`;

export const ProductPrice = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: #0066cc;
`;

export const ProductDescription = styled.p`
  font-size: 16px;
  line-height: 1.6;
  background-color: #e6f0ff;
  padding: 20px;
  border-radius: 16px;
  color: #003366;
`;

export const DetailRow = styled.div`
  display: flex;
  gap: 15px;
  font-size: 16px;
  color: #004c99;
`;

export const Label = styled.span`
  font-weight: 700;
  min-width: 100px;
`;

export const Value = styled.span`
  color: #00264d;
`;

export const Button = styled.button`
  margin-top: 25px;
  background: linear-gradient(to right, #004c99, #0066cc);
  color: white;
  padding: 14px 28px;
  font-size: 18px;
  font-weight: 700;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  width: fit-content;
  transition: background 0.3s ease;

  &:hover {
    background: #003366;
  }
`;
