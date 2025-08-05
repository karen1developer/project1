import styled from "styled-components";
import { Link } from "react-router-dom";

export const MainDiv = styled.header`
  width: 100%;
  height: 200px;
  background-color: white;
  box-shadow:
    rgba(0, 0, 0, 0.1) 0px 10px 20px,
    rgba(0, 0, 0, 0.06) 0px 6px 6px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

export const MininHeader = styled.div`
  width: 100%;
  height: 30px;
  border-bottom: 1px solid #c0cde8;
  display: flex;
  justify-content: center;
  background-color: #f0f4f8;
`;

export const MiniContact = styled.div`
  width: 80%;
  height: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #4682b4;
  font-size: 14px;
`;

export const MiniContactDetails = styled.span``;

export const IconsSpan = styled.span`
  position: relative;
  top: 2px;
  cursor: pointer;
  color: #4682b4;
  transition: color 0.3s ease;

  &:hover {
    color: #1f497d;
  }
`;

export const IconsSpan2 = styled.span`
  float: right;
  margin-right: 8px;
  position: relative;
  top: 2px;
  left: 8px;
  cursor: pointer;
  color: #4682b4;
  transition: color 0.3s ease;

  &:hover {
    color: #1f497d;
  }
`;

export const Header_Under = styled.div`
  width: 80%;
  height: 130px;
  margin: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    justify-content: center;
    gap: 10px;
  }
`;

export const My_Logo = styled(Link)`
  width: 230px;
  height: 210px;

  @media (max-width: 600px) {
    height: 100px;
    width: 160px;
  }
`;

export const Search_Input = styled.input`
  width: 400px;
  height: 40px;
  border-radius: 20px;
  padding-left: 15px;
  border: 2px solid #4682b4;
  font-size: 16px;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #1f497d;
  }

  @media (max-width: 900px) {
    width: 400px;
  }

  @media (max-width: 500px) {
    width: 90%;
  }
`;

export const LogoImage = styled.img`
  max-width: 100%;
  height: auto;
`;

export const HeaderItemsMain = styled.div`
  width: 80%;
  height: 40px;
  display: flex;
  margin: auto;
  gap: 25px;

  @media (max-width: 600px) {
    justify-content: center;
  }
`;

export const MenuItem = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
`;

export const HeaderLink = styled(Link)`
  color: #4682b4;
  font-weight: 600;
  text-decoration: none;
  font-size: 16px;
  transition: color 0.3s ease;

  &:hover {
    color: #1f497d;
  }
`;
