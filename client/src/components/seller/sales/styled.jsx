import styled from "styled-components";

export const SalesWrapper = styled.div`
  padding: 30px;
  background-color: #f9fafb;
  min-height: 100vh;
`;

export const SaleCard = styled.div`
  background: white;
  padding: 24px 28px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
  }
`;

export const ProductName = styled.h3`
  margin: 0 0 12px;
  color: #0d6efd;
  font-weight: 700;
`;

export const Detail = styled.p`
  margin: 6px 0;
  color: #555;
  font-size: 15px;
`;

export const Message = styled.p`
  margin: 20px 0;
  font-size: 16px;
  color: ${({ error }) => (error ? "#dc3545" : "#198754")};
  font-weight: 600;
`;
