import { useEffect, useState } from "react";
import axios from "axios";
import {
  ProductsWrapper,
  ProductCard,
  ProductImage,
  ProductInfo,
  ProductTitle,
  ProductPrice,
  ProductCategory,
  ProductDescription,
  Message,
  SeeButton,
  ModalOverlay,
  ModalContent,
  CloseButton,
  EditInput,
  SaveButton,
  DeleteButton,
} from "./styled";

export const Prod = () => {
  const [products, setProducts] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});

  const fetchProducts = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMsg("Մուտք գործելը պարտադիր է:");
      setLoading(false);
      return;
    }

    try {
      const res = await axios.get(
        "http://localhost:3001/seller/get_my_products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setProducts(res.data.reverse());
    } catch (err) {
      console.error(err);
      setMsg("❌ Սխալ տեղի ունեցավ ապրանքների բեռնելու过程中");
    }

    setLoading(false);
  };

  const fetchProductById = async (id) => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get(
        `http://localhost:3001/seller/get_my_product/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSelectedProduct(res.data);
      setIsEditing(false); // Reset editing mode
    } catch (err) {
      console.error(err);
      alert("Չհաջողվեց բեռնել տվյալները");
    }
  };

  const startEdit = () => {
    setEditData({
      name: selectedProduct.name,
      price: selectedProduct.price,
      category: selectedProduct.category,
      description: selectedProduct.description,
    });
    setIsEditing(true);
  };

  const saveEdit = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.put(
        `http://localhost:3001/seller/update_my_product/${selectedProduct._id}`,
        editData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setIsEditing(false);
      setSelectedProduct(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Չհաջողվեց փոփոխել ապրանքը");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async () => {
    const confirmDelete = window.confirm(
      "Վստա՞հ եք, որ ցանկանում եք ջնջել այս ապրանքը։"
    );
    if (!confirmDelete) return;

    const token = localStorage.getItem("token");
    try {
      await axios.delete(
        `http://localhost:3001/seller/delete_product/${selectedProduct._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setSelectedProduct(null);
      setIsEditing(false);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Չհաջողվեց ջնջել ապրանքը");
    }
  };

  return (
    <ProductsWrapper>
      <h2>Իմ ապրանքները</h2>

      {loading && <Message>Բեռնում է...</Message>}
      {msg && <Message error={msg.includes("❌")}>{msg}</Message>}
      {!loading && products.length === 0 && (
        <Message>Դուք դեռ ապրանք չեք ավելացրել։</Message>
      )}

      {products.map((product) => (
        <ProductCard key={product._id}>
          <ProductImage
            src={`http://localhost:3001/${product.image}`}
            alt={product.name}
          />
          <ProductInfo>
            <ProductTitle>{product.name}</ProductTitle>
            <ProductPrice>{product.price} դրամ</ProductPrice>
            <ProductCategory>Կատեգորիա: {product.category}</ProductCategory>
            <ProductDescription>{product.description}</ProductDescription>

            <SeeButton onClick={() => fetchProductById(product._id)}>
              Տեսնել
            </SeeButton>
          </ProductInfo>
        </ProductCard>
      ))}

      {selectedProduct && (
        <ModalOverlay
          onClick={() => {
            setSelectedProduct(null);
            setIsEditing(false);
          }}
        >
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <CloseButton
              onClick={() => {
                setSelectedProduct(null);
                setIsEditing(false);
              }}
            >
              ×
            </CloseButton>

            {!isEditing ? (
              <>
                <h3>{selectedProduct.name}</h3>
                <img
                  src={`http://localhost:3001/${selectedProduct.image}`}
                  alt={selectedProduct.name}
                  style={{ width: "100%", borderRadius: "12px" }}
                />
                <p>
                  <strong>Գին:</strong> {selectedProduct.price} դրամ
                </p>
                <p>
                  <strong>Կատեգորիա:</strong> {selectedProduct.category}
                </p>
                <p>
                  <strong>Նկարագրություն:</strong> {selectedProduct.description}
                </p>
                <SeeButton onClick={startEdit}>Փոփոխել</SeeButton>
                <DeleteButton onClick={deleteProduct}>Ջնջել</DeleteButton>
              </>
            ) : (
              <>
                <h3>Փոփոխել ապրանքը</h3>
                <EditInput
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                  placeholder="Անվանում"
                />
                <EditInput
                  value={editData.price}
                  onChange={(e) =>
                    setEditData({ ...editData, price: e.target.value })
                  }
                  placeholder="Գին"
                />
                <EditInput
                  value={editData.category}
                  onChange={(e) =>
                    setEditData({ ...editData, category: e.target.value })
                  }
                  placeholder="Կատեգորիա"
                />
                <EditInput
                  value={editData.description}
                  onChange={(e) =>
                    setEditData({ ...editData, description: e.target.value })
                  }
                  placeholder="Նկարագրություն"
                />
                <SaveButton onClick={saveEdit}>Պահպանել</SaveButton>
              </>
            )}
          </ModalContent>
        </ModalOverlay>
      )}
    </ProductsWrapper>
  );
};
