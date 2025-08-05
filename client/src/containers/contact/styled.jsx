import styled from 'styled-components';

export const ContactWrapper = styled.div`
  background: linear-gradient(to right, #f0f8ff, #ffffff);
  color: #003366;
  padding: 60px 30px;
  font-family: 'Segoe UI', sans-serif;
  max-width: 800px;
  margin: 100px auto;
  border-radius: 20px;
  box-shadow: 0 15px 40px rgba(0, 64, 128, 0.1);

  @media (max-width: 768px) {
    padding: 40px 20px;
    margin: 60px 15px;
  }
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 40px;
  color: #004080;
`;

export const Info = styled.div`
  margin-bottom: 40px;
  font-size: 18px;
  color: #004466;
  line-height: 1.6;
`;

export const InfoItem = styled.p`
  margin: 6px 0;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Input = styled.input`
  padding: 14px 18px;
  font-size: 16px;
  border: 2px solid #b3d9ff;
  border-radius: 10px;
  background-color: #f4faff;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #2a9df4;
    background-color: #e6f3ff;
  }
`;

export const Textarea = styled.textarea`
  padding: 14px 18px;
  font-size: 16px;
  border: 2px solid #b3d9ff;
  border-radius: 10px;
  background-color: #f4faff;
  resize: vertical;
  min-height: 120px;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #2a9df4;
    background-color: #e6f3ff;
  }
`;

export const Button = styled.button`
  background: linear-gradient(to right, #2a9df4, #005fa3);
  color: white;
  padding: 14px 26px;
  font-size: 17px;
  font-weight: 600;
  border: none;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 16px rgba(42, 157, 244, 0.2);

  &:hover {
    background: #2a7be4;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(42, 157, 244, 0.25);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 4px 10px rgba(42, 157, 244, 0.15);
  }
`;
