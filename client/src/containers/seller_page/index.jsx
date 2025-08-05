import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
  SellerWrapper,
  Container,
  Sidebar,
  SidebarTitle,
  NavItem,
  Content,
  Header,
  LogoutButton,
} from "./styled";

import { useLocation, useNavigate } from "react-router-dom";
import {
  NewProduct,
  Prod,
  Sales,
  SellerMain,
  Settings,
  SellerOrders
} from "../../components";

export const Seller = () => {
  const [seller, setSeller] = useState(null);

  const [departments, setDepartments] = useState([
    "Գլխավոր",
    "Ապրանքներ",
    "Վաճառքներ",
    "Նոր Ապրանք",
    "Կարգավորումներ",
    "Պատվերներ", 
  ]);

  const [selectedDepartment, setSelectedDepartment] = useState(0);

  const navigate = useNavigate();
  const loc = useLocation();

  useEffect(() => {
    const fetchSeller = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:3001/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setSeller(res.data);
      } catch (err) {
        console.error("Not authorized:", err.response?.data);
        setSeller(null);
      }
    };

    fetchSeller();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Դուրս եկաք");
    setSeller(null);
  };

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("/sign-in");
    }
  }, [seller]);

  useEffect(() => {
    if (seller && seller.role === "customer") {
      navigate("/profile/customer");
    }
  }, [seller, loc]);

  if (!seller) return <div>Բեռնվում է...</div>;

  return (
    <SellerWrapper>
      <Container>
        <Sidebar>
          <SidebarTitle>Իմ Վաճառող Ինֆո</SidebarTitle>

          {departments.map((e, i) => (
            <NavItem key={i} onClick={() => setSelectedDepartment(i)}>
              {e}
            </NavItem>
          ))}
        </Sidebar>

        <Content>
          <Header>Բարի գալուստ, {seller.name}</Header>

          {selectedDepartment === 0 && <SellerMain seller={seller} />}
          {selectedDepartment === 1 && <Prod seller={seller} />}
          {selectedDepartment === 2 && <Sales seller={seller} />}
          {selectedDepartment === 3 && <NewProduct seller={seller} />}
          {selectedDepartment === 4 && <Settings seller={seller} />}
          {selectedDepartment === 5 && <SellerOrders seller={seller} />}

          <LogoutButton onClick={handleLogout}>Դուրս գալ</LogoutButton>
        </Content>
      </Container>
    </SellerWrapper>
  );
};
