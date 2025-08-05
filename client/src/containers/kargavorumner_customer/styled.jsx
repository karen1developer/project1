import styled from "styled-components";

export const SettingsWrapper = styled.div`
  padding: 40px;
  max-width: 600px;
  margin: 50px auto;
  background: #f8f9fa;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  font-family: "Segoe UI", sans-serif;
`;

export const SettingsTitle = styled.h2`
  margin-bottom: 30px;
  text-align: center;
  font-size: 28px;
  color: #023e8a;
`;

export const FormGroup = styled.div`
  margin-bottom: 24px;
`;

export const Label = styled.label`
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  color: #333;
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  transition: border 0.3s ease;

  &:focus {
    border-color: #0077b6;
    outline: none;
  }
`;

export const SaveButton = styled.button`
  width: 100%;
  background-color: #0077b6;
  color: white;
  border: none;
  padding: 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  border-radius: 10px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #023e8a;
  }
`;

export const SuccessMessage = styled.p`
  color: #2f9e44;
  margin-top: 20px;
  font-weight: 600;
  text-align: center;
`;
