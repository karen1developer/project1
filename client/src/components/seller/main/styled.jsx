import styled from "styled-components";

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px 50px;
  margin-bottom: 50px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 25px 0;
    margin-bottom: 40px;
  }
`;

export const InfoCard = styled.div`
  background-color: #e9f0fb; /* lighter blue background */
  border-radius: 15px;
  padding: 25px 30px;
  box-shadow: 0 8px 20px rgba(70, 130, 180, 0.15); /* subtle blue shadow */
  display: flex;
  flex-direction: column;

  @media (max-width: 600px) {
    padding: 20px 25px;
  }
`;

export const InfoLabel = styled.span`
  font-weight: 700;
  font-size: 14px;
  color: #4682b4; /* steelblue */
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1.1px;
`;

export const InfoValue = styled.span`
  font-size: 20px;
  color: #1f497d; /* darker blue */
`;
