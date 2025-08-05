import styled from "styled-components";

export const SettingsWrapper = styled.div`
  background: #fff;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;
`;

export const SettingsTitle = styled.h2`
  font-size: 24px;
  color: #003366;
  margin-bottom: 30px;
  text-align: center;
`;

export const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`;

export const Label = styled.label`
  font-weight: bold;
  margin-bottom: 8px;
  color: #004c99;
`;

export const Input = styled.input`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #ccc;
  font-size: 16px;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #004c99;
  }
`;

export const SaveButton = styled.button`
  background: linear-gradient(to right, #004c99, #0066cc);
  color: white;
  border: none;
  padding: 14px 25px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-top: 10px;

  &:hover {
    background: #003366;
  }
`;

export const SuccessMessage = styled.div`
  margin-top: 20px;
  color: #28a745;
  font-weight: 600;
  text-align: center;
`;

export const ErrorMessage = styled.div`
  margin-top: 20px;
  color: #cc0000;
  font-weight: 600;
  text-align: center;
`;
