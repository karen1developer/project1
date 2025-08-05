import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  PageWrapper,
  ProductContainer,
  ProductImage,
  ProductDetails,
  ProductName,
  ProductPrice,
  ProductDescription,
  DetailRow,
  Label,
  Value,
  Button,
} from "./styled";

import { useParams } from "react-router-dom";
import axios from "axios";

import CircularIndeterminate from "../../components/progress";

export const OneProd = () => {
  const params = useParams();
  const [product, setProduct] = useState();

  useEffect(() => {
    async function getProductById() {
      const res = await axios.get(
        `http://localhost:3001/product/get-product-by-id/${params.id}`
      );
      console.log(res.data);

      setProduct(res.data);
    }
    getProductById();
  }, []);

  const handleAddToBusket = async (productId) => {
    const token = localStorage.getItem("token");
    if (!token) return toast.warn("Մուտք գործեք առաջինը։");

    try {
      let x = await axios.post(
        "http://localhost:3001/customer/add-to-busket",
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Ապրանքը ավելացվել է զամբյուղ։");
    } catch (err) {
      toast.warn("Դուք վաճառողի էջում եք");
    }
  };

  return (
    <PageWrapper>
      <ProductContainer>
        {product ? (
          <>
            <ProductImage
              src={`http://localhost:3001/${product?.image}`}
              alt={product?.name}
            />

            <ProductDetails>
              <ProductName>{product?.name}</ProductName>
              <ProductPrice>{product?.price}</ProductPrice>
              <ProductDescription>{product?.description}</ProductDescription>

              <DetailRow>
                <Label>Վաճառող:</Label>
                <Value>{product?.owner}</Value>
              </DetailRow>

              <DetailRow>
                <Label>Տեսակ:</Label>
                <Value>{product?.category}</Value>
              </DetailRow>

              <Button onClick={() => handleAddToBusket(product._id)}>
                Ավելացնել զամբյուղ
              </Button>
            </ProductDetails>
          </>
        ) : (
          <CircularIndeterminate />
        )}{" "}
      </ProductContainer>
    </PageWrapper>
  );
};
