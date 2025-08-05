import { Link } from "react-router-dom";
import styled from "styled-components";

export const RegistrationWrapper = styled.div`
  background: linear-gradient(135deg, #cce4ff, #004c99);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const RegistrationCard = styled.form`
  background-color: white;
  padding: 40px 50px;
  border-radius: 20px;
  box-shadow: 0 12px 25px rgba(0, 76, 153, 0.25);
  width: 600px;
  max-width: 90%;
  color: #003366;
`;

export const Title = styled.h2`
  color: #004c99;
  text-align: center;
  margin-bottom: 30px;
  font-weight: 700;
  font-size: 28px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  margin-bottom: 20px;
  border: 2px solid #a6c8ff;
  border-radius: 12px;
  font-size: 16px;
  color: #003366;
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
  background-color: #0077cc;
  color: white;
  padding: 14px 0;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.15s ease;

  &:hover {
    background-color: #005fa3;
    transform: translateY(-2px);
  }

  &:active {
    background-color: #004c7f;
    transform: translateY(0);
  }
`;

export const MyP = styled.p`
  text-align: center;
  margin-top: 20px;
  color: #004c99;
  font-weight: 600;
`;

export const MyLink = styled(Link)`
  color: #0077cc;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #005fa3;
    text-decoration: underline;
  }
`;
