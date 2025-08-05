import styled from "styled-components";

export const FormWrapper = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  max-width: 600px;
  width: 100%;
  box-shadow: 0 4px 14px rgba(70, 130, 180, 0.15);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const Field = styled.div`
  margin-bottom: 18px;
`;

export const Label = styled.label`
  font-weight: 600;
  display: block;
  margin-bottom: 8px;
  color: #1f497d;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1.8px solid #a7c0e8;
  font-size: 16px;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #1f497d;
    outline: none;
  }
`;

export const Textarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: 1.8px solid #a7c0e8;
  resize: vertical;
  font-size: 16px;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #1f497d;
    outline: none;
  }
`;

export const Button = styled.button`
  padding: 14px 28px;
  background-color: #1f497d;
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #145183;
  }
`;

export const Message = styled.p`
  margin-top: 16px;
  color: ${({ error }) => (error ? "#cc4444" : "#2e7d32")};
  font-weight: 600;
`;
