import {
  FooterWrapper,
  FooterTop,
  FooterMiddle,
  FooterBottom,
  FooterColumn,
  Logo,
  Title,
  Text,
  NavLink,
  SocialIcons,
  IconWrapper,
} from "./styled";
import { FaFacebookF, FaInstagram, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export const Footer = () => {
  return (
    <FooterWrapper>
      <FooterTop>
        <Logo>Իմ Ձեռն</Logo>
        <Text>Ձեր ձեռագործ արվեստների շուկան․ գնում և վաճառք՝ մեկ վայրում։</Text>
      </FooterTop>

      <FooterMiddle>
        <FooterColumn>
          <Title>Օգտակար հղումներ</Title>
          <NavLink to="/about">Մեր Մասին</NavLink>
          <NavLink to="/products">Ապրանքներ</NavLink>
          <NavLink to="/contact">Կապ</NavLink>
          <NavLink to="/sign-up">Գրանցում</NavLink>
        </FooterColumn>

        <FooterColumn>
          <Title>Կապ մեզ հետ</Title>
          <Text><FaPhoneAlt /> +374 77 23 40 40</Text>
          <Text><FaEnvelope /> info@imdzern.am</Text>
        </FooterColumn>

        <FooterColumn>
          <Title>Հետևեք մեզ</Title>
          <SocialIcons>
            <IconWrapper href="#"><FaFacebookF /></IconWrapper>
            <IconWrapper href="#"><FaInstagram /></IconWrapper>
          </SocialIcons>
        </FooterColumn>
      </FooterMiddle>

      <FooterBottom>
        <Text>© 2025 ImDzern Art LLC. Բոլոր իրավունքները պաշտպանված են։</Text>
      </FooterBottom>
    </FooterWrapper>
  );
};

