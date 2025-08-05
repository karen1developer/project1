import { Link } from "react-router-dom";
import styled from "styled-components";

export const RegistrationWrapper = styled.div`
  background: linear-gradient(135deg, #e6f0ff, #fffaf0);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const RegistrationCard = styled.form`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  padding: 50px 40px;
  border-radius: 25px;
  box-shadow: 0 15px 60px rgba(0, 0, 0, 0.2);
  width: 600px;
  max-width: 100%;
  box-sizing: border-box;

  @media (max-width: 650px) {
    padding: 30px 25px;
  }
`;

export const Title = styled.h2`
  color: #003366;
  text-align: center;
  margin-bottom: 40px;
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 1.2px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 20px;
  font-size: 16px;
  border: 1.5px solid ${({ hasError }) => (hasError ? "#d32f2f" : "#004c99")};
  border-radius: 12px;
  background-color: #f0f5ff;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #0066cc;
    background-color: #e6f0ff;
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 16px 0;
  background: linear-gradient(to right, #004c99, #0066cc);
  color: white;
  font-size: 18px;
  font-weight: 700;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #003366;
  }
`;

export const MyP = styled.p`
  text-align: center;
  margin-top: 30px;
  font-size: 14px;
  color: #004c99;
`;

export const MyLink = styled(Link)`
  color: #004c99;
  font-weight: 700;
  text-decoration: none;
  transition: color 0.3s;

  &:hover {
    color: #0066cc;
    text-decoration: underline;
  }
`;
