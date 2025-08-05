import { Link } from "react-router-dom";
import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background-color: #f0f4f8;
  color: #333;
  padding: 40px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  border-top: 1px solid #c0cde8;
`;

export const FooterTop = styled.div`
  border-bottom: 1px solid #b0bedf;
  padding-bottom: 20px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #4682b4;  /* blue */
`;

export const FooterMiddle = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 30px;
  gap: 30px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

export const FooterColumn = styled.div`
  flex: 1 1 220px;
  min-width: 220px;
`;

export const Logo = styled.h2`
  font-size: 28px;
  font-weight: bold;
  color: #4682b4;
  margin-bottom: 15px;
  letter-spacing: 1px;
`;

export const Title = styled.div`
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 12px;
  color: #4682b4;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

export const Text = styled.div`
  font-size: 14px;
  line-height: 1.6;
  color: #333;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const NavLink = styled(Link)`
  font-size: 14px;
  color: #333;
  text-decoration: none;
  margin-bottom: 10px;
  display: block;
  transition: color 0.3s ease;

  &:hover {
    color: #4682b4;
  }
`;

export const SocialIcons = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 15px;
`;

export const IconWrapper = styled.a`
  font-size: 20px;
  color: #333;
  transition: color 0.3s ease;

  &:hover {
    color: #4682b4;
  }
`;

export const FooterBottom = styled.div`
  margin-top: 40px;
  text-align: center;
  font-size: 14px;
  color: #999;
  letter-spacing: 0.5px;
`;
