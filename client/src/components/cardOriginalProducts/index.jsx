import styled from "styled-components";
import { FaStar } from "react-icons/fa";

const Card = styled.div`
  width: 360px;
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: 0.3s;
  font-family: "Segoe UI", sans-serif;
  margin: 20px auto;
  overflow: hidden;
  position: relative;
  cursor: pointer;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 400px) {
    width: 90%;
  }
`;

const Badge = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background: linear-gradient(
    to right,
    rgba(169, 3, 41, 1) 0%,
    rgba(196, 72, 72, 1) 44%,
    rgba(170, 34, 56, 1) 100%
  );
  color: #fff;
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-radius: 10px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.2);
  z-index: 10;
`;

const Tilt = styled.div`
  overflow: hidden;
`;

const ImgWrapper = styled.div`
  height: 200px;
  overflow: hidden;

  @media (max-width: 400px) {
    height: 180px;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s;

    ${Card}:hover & {
      transform: scale(1.05);
    }
  }
`;

const Info = styled.div`
  padding: 20px;
`;

const Category = styled.div`
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #71717a;
  margin-bottom: 5px;
`;

const Title = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: #18181b;
  margin: 0 0 10px;
  letter-spacing: -0.5px;

  @media (max-width: 400px) {
    font-size: 16px;
  }
`;

const Desc = styled.p`
  font-size: 13px;
  color: #52525b;
  line-height: 1.4;
  margin-bottom: 12px;
`;

const Feats = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 15px;
`;

const Feat = styled.span`
  font-size: 10px;
  background: #f4f4f5;
  color: #71717a;
  padding: 3px 8px;
  border-radius: 10px;
  font-weight: 500;
`;

const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;

  @media (max-width: 400px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
`;

const Price = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5px;
`;

const OldPrice = styled.span`
  font-size: 13px;
  text-decoration: line-through;
  color: #a1a1aa;
  margin-bottom: 2px;
`;

const NewPrice = styled.span`
  font-size: 20px;
  font-weight: 700;
  color: #18181b;
`;

const Button = styled.button`
  background: linear-gradient(45deg, #18181b, #27272a);
  color: #fff;
  border: none;
  border-radius: 10px;
  padding: 8px 15px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: 0.3s;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1);

  &:hover {
    background: linear-gradient(45deg, #27272a, #3f3f46);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
  }

  svg {
    transition: transform 0.3s;
  }

  &:hover svg {
    transform: rotate(-10deg) scale(1.1);
  }

  @media (max-width: 400px) {
    width: 100%;
    justify-content: center;
  }
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid #f4f4f5;
  padding-top: 12px;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;

  span {
    margin-left: 6px;
    font-size: 11px;
    color: #71717a;
  }
`;

const Stock = styled.div`
  font-size: 11px;
  font-weight: 600;
  color: #22c55e;
`;

export const ProductCard22 = ({element}) => {
  return (
    <Card>
      {/* <Badge>HOT SALE</Badge> */}
      <Tilt>
        <ImgWrapper>
          <img
            src="https://images.unsplash.com/photo-1544237526-cae15a57ed1e?crop=entropy&cs=srgb&fm=jpg&ixid=M3wzMjM4NDZ8MHwxfHJhbmRvbXx8fHx8fHx8fDE3NDkwNDY5NjB8&ixlib=rb-4.1.0&q=85"
            alt="Premium Laptop"
          />
        </ImgWrapper>
      </Tilt>
      <Info>
        <Category>High-Performance Laptop</Category>
        <Title>UltraBook Pro X</Title>
        <Desc>
          Cutting-edge performance with Intel Core i9, 32GB RAM, and a 1TB SSD
          in a sleek, lightweight design.
        </Desc>
        <Feats>
        </Feats>
        <Bottom>
          <Price>
            {/* <OldPrice>$2,499</OldPrice> */}
            <NewPrice>$1,999</NewPrice>
          </Price>
          <Button>
            <span>Add to Cart</span>
            <svg
              className="icon"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
          </Button>
        </Bottom>
        <Meta>
          <Rating>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} color="#FFD700" size={14} />
            ))}
            <span>245 Reviews</span>
          </Rating>
          <Stock>To Busket</Stock>
        </Meta>
      </Info>
    </Card>
  );
};
