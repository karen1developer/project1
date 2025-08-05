import styled from "styled-components";

export const SellerWrapper = styled.div`
  background-color: #e6f0ff; /* soft light blue */
  min-height: 100vh;
  padding: 50px 30px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #003366;
  display: flex;
  justify-content: center;

  @media (max-width: 900px) {
    padding: 30px 15px;
  }

  @media (max-width: 600px) {
    padding: 20px 10px;
    flex-direction: column;
    align-items: center;
  }
`;

export const Container = styled.div`
  background: white;
  width: 900px;
  border-radius: 25px;
  box-shadow: 0 20px 50px rgba(0, 76, 153, 0.15);
  display: flex;
  overflow: hidden;

  @media (max-width: 900px) {
    width: 100%;
    flex-direction: column;
    border-radius: 20px;
  }
`;

export const Sidebar = styled.div`
  background-color: #004c99; /* deep blue */
  width: 250px;
  padding: 40px 30px;
  color: white;
  display: flex;
  flex-direction: column;
  gap: 30px;

  @media (max-width: 900px) {
    width: 100%;
    flex-direction: row;
    justify-content: space-around;
    padding: 20px 10px;
    gap: 10px;
    border-radius: 20px 20px 0 0;
  }

  @media (max-width: 600px) {
    flex-wrap: wrap;
  }
`;

export const SidebarTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 20px;
  letter-spacing: 1.2px;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const NavItem = styled.button`
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  text-align: left;
  padding: 10px 0;
  cursor: pointer;
  transition: color 0.25s ease;
  white-space: nowrap;

  &:hover,
  &:focus {
    color: #a6c8ff; /* lighter blue on hover */
  }

  @media (max-width: 900px) {
    text-align: center;
    padding: 8px 12px;
    font-size: 16px;
  }
`;

export const Content = styled.div`
  flex: 1;
  padding: 40px 60px;

  @media (max-width: 900px) {
    padding: 30px 25px 40px;
  }

  @media (max-width: 600px) {
    padding: 25px 15px 35px;
  }
`;

export const Header = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 40px;
  color: #004c99;

  @media (max-width: 600px) {
    font-size: 28px;
    margin-bottom: 30px;
  }
`;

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
  background-color: #f0f5ff; /* very light blue */
  border-radius: 15px;
  padding: 25px 30px;
  box-shadow: 0 8px 20px rgba(0, 76, 153, 0.1);
  display: flex;
  flex-direction: column;

  @media (max-width: 600px) {
    padding: 20px 25px;
  }
`;

export const InfoLabel = styled.span`
  font-weight: 700;
  font-size: 14px;
  color: #004c99;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 1.1px;
`;

export const InfoValue = styled.span`
  font-size: 20px;
  color: #003366;
`;

export const LogoutButton = styled.button`
  background-color: #004c99;
  color: white;
  border: none;
  padding: 16px 40px;
  border-radius: 30px;
  font-size: 18px;
  cursor: pointer;
  font-weight: 700;
  transition: background-color 0.3s ease;
  display: block;
  margin: 0 auto;

  &:hover {
    background-color: #a6c8ff;
    color: #003366;
  }

  @media (max-width: 600px) {
    width: 100%;
    font-size: 16px;
    padding: 14px 0;
  }
`;
