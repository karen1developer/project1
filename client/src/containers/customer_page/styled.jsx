import styled from "styled-components";
import { Link } from "react-router-dom";

export const AccountWrapper = styled.div`
  background: linear-gradient(to right, #e6f0ff, #fffaf0);
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 60px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

export const Container = styled.div`
  display: flex;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  width: 100%;
  max-width: 1000px;
  border-radius: 25px;
  box-shadow: 0 15px 60px rgba(0, 0, 0, 0.2);
  overflow: hidden;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

export const Sidebar = styled.div`
  background: linear-gradient(135deg, #003366, #004c99);
  color: white;
  width: 280px;
  padding: 40px 25px;
  display: flex;
  flex-direction: column;
  gap: 25px;

  @media (max-width: 900px) {
    width: 100%;
    flex-direction: row;
    justify-content: space-around;
    padding: 20px;
  }
`;

export const SidebarTitle = styled.h2`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 10px;

  @media (max-width: 900px) {
    display: none;
  }
`;

export const NavItem = styled(Link)`
  font-size: 16px;
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
  transition: background 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

export const NavItem2 = styled.div`
  font-size: 16px;
  color: white;
  text-decoration: none;
  padding: 10px;
  border-radius: 8px;
  transition: background 0.3s;
  cursor: pointer;
  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;


export const Content = styled.div`
  flex: 1;
  padding: 50px;

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

export const Header = styled.h1`
  font-size: 28px;
  font-weight: bold;
  color: #003366;
  margin-bottom: 40px;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
`;

export const InfoCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 25px;
  box-shadow: 0 6px 24px rgba(0, 76, 153, 0.15);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const InfoLabel = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #004c99;
  text-transform: uppercase;
  margin-bottom: 6px;
`;

export const InfoValue = styled.span`
  font-size: 18px;
  color: #333;
`;

export const LogoutButton = styled.button`
  background: linear-gradient(to right, #004c99, #0066cc);
  color: white;
  border: none;
  padding: 14px 35px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  transition: background 0.3s ease;
  display: block;
  margin: 0 auto;

  &:hover {
    background: #af7944;
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 12px 0;
  }
`;
