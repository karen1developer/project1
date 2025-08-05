import { useEffect, useState } from "react";
import axios from "axios";
import {
  AccountWrapper,
  Container,
  Sidebar,
  SidebarTitle,
  NavItem,
  Content,
  Header,
  InfoGrid,
  InfoCard,
  InfoLabel,
  InfoValue,
  LogoutButton,
  NavItem2,
} from "./styled";

import { useNavigate, useLocation } from "react-router-dom";
import { Settings } from "../kargavorumner_seller/indes";

export const Customer = () => {
  const [user, setUser] = useState(null);

  const [selectedDepartment, setSelectedDepartment] = useState(0);

  const navigate = useNavigate();

  const loc = useLocation();

  console.log(loc);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:3001/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUser(res.data);
      } catch (err) {
        console.error("Not authorized:", err);
        setUser(null);
      }
    };

    fetchUser();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/sign-in");
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/sign-in");
    }
  }, []);

  useEffect(() => {
    if (user && user.role === "seller") {
      navigate("/profile/seller");
    }
  }, [user, loc]);

  if (!user) return <div>Բեռնվում է...</div>;
  if (user.role !== "customer") {
    return <div>Այս էջը հասանելի չէ։</div>;
  }

  return (
    <AccountWrapper>
      <Container>
        <Sidebar>
          <SidebarTitle>Իմ Ակաունթը</SidebarTitle>
          <NavItem to={"/products"}>Ստեղծել Պատվեր</NavItem>
          <NavItem2 onClick={() => setSelectedDepartment(1)}>
            Կարգավորումներ
          </NavItem2>
        </Sidebar>

        <Content>
          <Header>Բարի գալուստ, {user.name}</Header>
          {selectedDepartment === 1 ? (
            <Settings seller={user} setUser={setUser} />
          ) : (
            <>
              <InfoGrid>
                <InfoCard>
                  <InfoLabel>Անուն</InfoLabel>
                  <InfoValue>{user.name}</InfoValue>
                </InfoCard>
                <InfoCard>
                  <InfoLabel>Էլ․ հասցե</InfoLabel>
                  <InfoValue>{user.email}</InfoValue>
                </InfoCard>
                <InfoCard>
                  <InfoLabel>Հեռախոսահամար</InfoLabel>
                  <InfoValue>{user.phone}</InfoValue>
                </InfoCard>
                <InfoCard>
                  <InfoLabel>Դերը</InfoLabel>
                  <InfoValue>{user.role}</InfoValue>
                </InfoCard>
                <InfoCard>
                  <InfoLabel>Ընդհանուր Պատվերներ</InfoLabel>
                  <InfoValue>{user.ordersCount}</InfoValue>
                </InfoCard>
                <InfoCard>
                  <InfoLabel>Վերջին պատվերի ամսաթիվ</InfoLabel>
                  <InfoValue>{user.lastOrderDate}</InfoValue>
                </InfoCard>
              </InfoGrid>
            </>
          )}

          <LogoutButton onClick={handleLogout}>Դուրս գալ</LogoutButton>
        </Content>
      </Container>
    </AccountWrapper>
  );
};
