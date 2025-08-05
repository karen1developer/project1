import styled from 'styled-components';

export const AboutWrapper = styled.div`
  background: linear-gradient(to right, #f0f6ff, #ffffff);
  color: #003366;
  padding: 60px 30px;
  font-family: 'Segoe UI', sans-serif;
  max-width: 1000px;
  margin: 100px auto;
  border-radius: 20px;
  box-shadow: 0 12px 40px rgba(0, 51, 102, 0.1);
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 768px) {
    padding: 40px 20px;
    margin: 60px 15px;
  }
`;

export const Title = styled.h1`
  text-align: center;
  font-size: 38px;
  font-weight: 700;
  margin-bottom: 40px;
  color: #004080;
  letter-spacing: 1px;
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

export const Paragraph = styled.p`
  font-size: 18px;
  line-height: 1.8;
  background: #e6f0ff;
  padding: 22px 26px;
  border-radius: 16px;
  border-left: 5px solid #004080;
  color: #003366;
  box-shadow: 0 6px 20px rgba(0, 64, 128, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background-color: #dbefff;
    border-left-color: #2a9df4;
  }
`;

export const Highlight = styled.span`
  font-weight: bold;
  color: #2a9df4;
`;
