import styled from "styled-components";

export const ProductsWrapper = styled.div`
  padding: 30px;
  background-color: #f9fafb; /* light subtle background */
  min-height: 100vh;
`;

export const ProductCard = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
  margin-bottom: 20px;
  background: white;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: center;
  }
`;

export const ProductImage = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 12px;
  object-fit: cover;

  @media (max-width: 600px) {
    width: 100%;
    height: auto;
  }
`;

export const ProductInfo = styled.div`
  flex: 1;
`;

export const ProductTitle = styled.h3`
  margin: 0 0 10px 0;
  color: #0d6efd;
`;

export const ProductPrice = styled.p`
  font-weight: bold;
  color: #198754;
  margin: 6px 0;
`;

export const ProductCategory = styled.p`
  font-style: italic;
  color: #666;
  margin: 6px 0;
`;

export const ProductDescription = styled.p`
  margin-top: 8px;
  line-height: 1.5;
  color: #444;
`;

export const Message = styled.p`
  color: ${({ error }) => (error ? "#dc3545" : "#198754")};
  font-size: 16px;
  margin: 20px 0;
`;

export const SeeButton = styled.button`
  background: #0d6efd;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  margin-top: 15px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;

  &:hover {
    background: #084298;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(13, 110, 253, 0.3);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

export const ModalContent = styled.div`
  background: white;
  padding: 30px;
  border-radius: 16px;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 0 20px rgba(13, 110, 253, 0.3);
  position: relative;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 10px;
  right: 15px;
  font-size: 24px;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
  transition: color 0.2s ease;

  &:hover {
    color: #dc3545;
  }
`;

export const EditInput = styled.input`
  width: 100%;
  margin: 12px 0;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;

  &:focus {
    border-color: #0d6efd;
    outline: none;
  }
`;

export const SaveButton = styled.button`
  background: #198754;
  color: white;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  margin-top: 10px;
  transition: background 0.3s ease;

  &:hover {
    background: #146c43;
  }
`;

export const DeleteButton = styled.button`
  background-color: #dc3545;
  color: white;
  padding: 10px 20px;
  margin-top: 10px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #b02a37;
  }
`;
