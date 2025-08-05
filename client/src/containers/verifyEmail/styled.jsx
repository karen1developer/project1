import styled from "styled-components";

export const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1.5px solid #ccc;
  border-radius: 8px;
  width: 100%;
  margin-bottom: 1.25rem;
  font-size: 16px;
  transition: border-color 0.3s;

  &:focus {
    outline: none;
    border-color: #2c7be5;
    box-shadow: 0 0 5px rgba(44, 123, 229, 0.5);
  }
`;

export const Button = styled.button`
  padding: 0.75rem 1.5rem;
  background-color: #2c7be5;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 700;
  font-size: 16px;
  transition: background-color 0.3s, transform 0.15s;

  &:hover {
    background-color: #1a5dc9;
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;
