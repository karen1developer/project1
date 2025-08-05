import { InfoGrid, InfoCard, InfoLabel, InfoValue } from "./styled";

export const SellerMain = ({seller}) => {
  return (
    <InfoGrid>
      <InfoCard>
        <InfoLabel>Անուն և Ազգանուն</InfoLabel>
        <InfoValue>{seller.name}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Էլ.հասցե</InfoLabel>
        <InfoValue>{seller.email}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Հեռախոսահամար</InfoLabel>
        <InfoValue>{seller.phone}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Խանութի Հասցե</InfoLabel>
        <InfoValue>{seller.storeAddress || "Լրացված չէ"}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Դերը</InfoLabel>
        <InfoValue>{seller.role}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Ապրանքների Քանակ</InfoLabel>
        <InfoValue>{seller.productsListed ?? 0}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Ընդհանուր Վաճառքներ</InfoLabel>
        <InfoValue>{seller.totalSales ?? 0}</InfoValue>
      </InfoCard>
      <InfoCard>
        <InfoLabel>Վերջին Վաճառքի Ամսաթիվ</InfoLabel>
        <InfoValue>{seller.lastSaleDate || "Լրացված չէ"}</InfoValue>
      </InfoCard>
    </InfoGrid>
  );
};
