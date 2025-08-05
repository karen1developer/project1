import styled from "styled-components";

export const PageWrapper = styled.main`
  min-height: 100vh;
  background: linear-gradient(135deg, #f9f9f9 0%, #e9e2d0 100%);
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #3a3a3a;
  padding: 0 20px 60px;
  box-sizing: border-box;
`;

export const HeaderSection = styled.header`
  max-width: 1200px;
  margin: 0 auto 50px;
  padding: 40px 20px 60px;
  text-align: center;
  background: #4b5d7f;
  color: white;
  border-radius: 20px;
  box-shadow: 0 10px 35px rgba(75, 93, 127, 0.3);

  h1 {
    font-size: 3rem;
    margin-bottom: 12px;
    letter-spacing: 3px;
    font-weight: 900;
  }

  p {
    font-size: 1.25rem;
    font-weight: 400;
    opacity: 0.85;
  }

  @media (max-width: 600px) {
    padding: 30px 15px 40px;

    h1 {
      font-size: 2.25rem;
    }

    p {
      font-size: 1rem;
    }
  }
`;

export const CarouselWrapper = styled.section`
  max-width: 1100px;
  margin: 0 auto 70px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 15px 40px rgba(75, 93, 127, 0.25);
`;

export const CategoriesTitle = styled.h2`
  max-width: 1100px;
  margin: 0 auto 40px;
  font-size: 2.5rem;
  font-weight: 700;
  color: #5b4b3c;
  text-align: center;
  letter-spacing: 1.3px;
  text-transform: uppercase;

  @media (max-width: 600px) {
    font-size: 1.8rem;
    margin-bottom: 30px;
  }
`;

export const CategoriesGrid = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 35px;

  @media (max-width: 600px) {
    gap: 25px;
  }
`;

export const EmptyState = styled.p`
  color: #a05e2a;
  font-size: 1.2rem;
  text-align: center;
  margin-top: 50px;
  font-weight: 600;
`;
