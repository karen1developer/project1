import {
  IconsSpan,
  MainDiv,
  MiniContact,
  MiniContactDetails,
  MininHeader,
  IconsSpan2,
  Header_Under,
  My_Logo,
  Search_Input,
  LogoImage,
  HeaderItemsMain,
  MenuItem,
  HeaderLink,
} from "./styled";

import { Link } from "react-router-dom";

import { Logo } from "../../assets/images";

import { BsTelephone } from "react-icons/bs";
import { GrLanguage } from "react-icons/gr";
import { FaRegUser } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";

import { MENU_ITEMS } from "../../assets/arrays";

export const Header = () => {
  return (
    <MainDiv>
      <MininHeader>
        <MiniContact>
          <MiniContactDetails>
            <IconsSpan>
              <BsTelephone />
            </IconsSpan>
            +374 77 234040
          </MiniContactDetails>
          <MiniContactDetails>
            <IconsSpan>
              <GrLanguage />
            </IconsSpan>
            <IconsSpan2>
              <HeaderLink to={"/sign-up"}>
                {" "}
                <FaRegUser />{" "}
              </HeaderLink>

              <Link to={"/busket"}>
                <FaBasketShopping />
              </Link>
            </IconsSpan2>
          </MiniContactDetails>
        </MiniContact>
      </MininHeader>
      <Header_Under>
        <My_Logo to={"/"}>
          <LogoImage src={Logo} width={"100%"} height={"100%"} />
        </My_Logo>
        <Search_Input placeholder="Որոնում" />
      </Header_Under>
      <HeaderItemsMain>
        {MENU_ITEMS.map((e, i) => (
          <MenuItem key={i}>
            <HeaderLink to={e.to}>{e.name}</HeaderLink>
          </MenuItem>
        ))}
      </HeaderItemsMain>
    </MainDiv>
  );
};
