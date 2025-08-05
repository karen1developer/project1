import styled from "styled-components";
import { Link } from "react-router-dom";

export const PageWrapper = styled.div`
  background-color: white;
  color: #003366;
  padding: 60px 20px;
  margin: 100px auto;
  max-width: 1200px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 36px;
  margin-bottom: 50px;
  font-weight: 700;
  color: #004c99;
`;

export const FilterWrapper = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 50px;
`;

export const FilterGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-weight: 700;
  margin-bottom: 8px;
  color: #004c99;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const Input = styled.input`
  padding: 12px 15px;
  border: 2px solid #a6c8ff;
  border-radius: 10px;
  background-color: #f0f5ff;
  font-size: 16px;
  color: #003366;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #0066cc;
    background-color: #e6f0ff;
  }
`;

export const Select = styled.select`
  padding: 12px 15px;
  border: 2px solid #a6c8ff;
  border-radius: 10px;
  background-color: #f0f5ff;
  font-size: 16px;
  color: #003366;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #0066cc;
    background-color: #e6f0ff;
  }
`;

export const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 30px;
`;

export const ProductCard = styled(Link)`
  background-color: #f0f5ff;
  border-radius: 16px;
  padding: 20px;
  text-align: center;
  box-shadow: 0 6px 18px rgba(0, 76, 153, 0.12);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  color: #003366;
  text-decoration: none;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 30px rgba(0, 76, 153, 0.25);
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 12px;
  margin-bottom: 15px;
  box-shadow: 0 4px 12px rgba(0, 76, 153, 0.1);
`;

export const ProductName = styled.h3`
  margin: 0 0 10px;
  font-size: 20px;
  font-weight: 700;
  color: #004c99;
`;

export const ProductPrice = styled.p`
  font-size: 18px;
  font-weight: 600;
  color: #0077cc;
`;

export const PaginationWrapper = styled.div`
  display: flex;
  justify-content: center;
  margin: 30px 0 0;
  gap: 20px;
  align-items: center;
`;

export const PaginationButton = styled.button`
  padding: 10px 16px;
  background-color: #0077cc;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.3s;

  &:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }

  &:hover:not(:disabled) {
    background-color: #005fa3;
  }
`;
