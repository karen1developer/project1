import { useEffect, useState } from "react";
import { ControlledCarousel, ProductCard } from "../../components";
import axios from "axios";
import {
  PageWrapper,
  HeaderSection,
  CarouselWrapper,
  CategoriesTitle,
  CategoriesGrid,
  EmptyState,
} from "./styled";

export const Home = () => {
  const [topCategories, setTopCategories] = useState([]);

  useEffect(() => {
    async function getCategories() {
      try {
        const result = await axios.get(
          "http://localhost:3001/product/top-categories"
        );
        setTopCategories(result.data);
      } catch (err) {
        console.error(err);
      }
    }
    getCategories();
  }, []);

  return (
    <PageWrapper>
      <HeaderSection>
        <h1>Բարի գալուստ մեր խանութ</h1>
        <p>Ահա Ձեր համար ընտրված լավագույն կատեգորիաներն ու ապրանքները։</p>
      </HeaderSection>

      <CarouselWrapper>
        <ControlledCarousel />
      </CarouselWrapper>

      <CategoriesTitle>Լավագույն կատեգորիաներ</CategoriesTitle>

      {topCategories.length ? (
        <CategoriesGrid>
          {topCategories.map((category, i) => (
            <ProductCard element={category} key={category.id || i} />
          ))}
        </CategoriesGrid>
      ) : (
        <EmptyState>Ներկայումս կատեգորիաներ չեն գտնվել։</EmptyState>
      )}
    </PageWrapper>
  );
};
