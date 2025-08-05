import styled from "styled-components";

export const SettingsWrapper = styled.div`
  background: white;
  padding: 30px 40px;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const Field = styled.div`
  margin-bottom: 20px;
`;

export const Label = styled.label`
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
  font-size: 15px;
  color: #0d6efd;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1.5px solid #ced4da;
  font-size: 16px;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #0d6efd;
    outline: none;
    box-shadow: 0 0 5px rgba(13, 110, 253, 0.4);
  }
`;

export const Button = styled.button`
  padding: 14px 28px;
  background-color: #0d6efd;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0b5ed7;
  }
`;

export const Message = styled.p`
  margin-top: 20px;
  font-weight: 600;
  font-size: 16px;
  color: ${({ error }) => (error ? "#dc3545" : "#198754")};
`;
