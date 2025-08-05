import { useState, useEffect } from "react";
import axios from "axios";
import {
  PageWrapper,
  Title,
  FilterWrapper,
  FilterGroup,
  Label,
  Input,
  Select,
  ProductsGrid,
  ProductCard,
  ProductImage,
  ProductName,
  ProductPrice,
  PaginationWrapper,
  PaginationButton,
} from "./styled";

import { useLocation, useNavigate } from "react-router-dom";

export const Product = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryFilter = queryParams.get("category");

  const [filters, setFilters] = useState({
    price: "",
    model: "",
    color: "",
    category: categoryFilter || "", // use URL param as default
  });

  const [filterOptions, setFilterOptions] = useState({
    categories: [],
    models: [],
    colors: [],
  });

  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 20; // match backend limit
  const navigate = useNavigate();

  // Fetch products from backend API with pagination
  const fetchProducts = async (pageNumber, activeFilters = filters) => {
    try {
      const params = new URLSearchParams({
        page: pageNumber,
        ...(activeFilters.price && { price: activeFilters.price }),
        ...(activeFilters.model && { model: activeFilters.model }),
        ...(activeFilters.color && { color: activeFilters.color }),
        ...(activeFilters.category && { category: activeFilters.category }),
      });

      const res = await axios.get(
        `http://localhost:3001/product/paginated?${params.toString()}`
      );

      setProducts(res.data.products);
      setTotalPages(res.data.totalPages);
      setPage(res.data.page);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    }
  };

  useEffect(() => {
    const fetchFilterOptions = async () => {
      try {
        const res = await axios.get("http://localhost:3001/product/filters");
        setFilterOptions(res.data);
      } catch (err) {
        console.error("Failed to fetch filter options:", err);
      }
    };

    fetchFilterOptions();
  }, []);

  const filteredProducts = products.filter((product) => {
    const maxPrice = parseInt(filters.price);

    let productPrice;
    if (typeof product.price === "string") {
      productPrice = parseInt(product.price.replace(/\D/g, ""));
    } else if (typeof product.price === "number") {
      productPrice = product.price;
    } else {
      productPrice = 0;
    }

    return (
      (!filters.price || productPrice <= maxPrice) &&
      (!filters.model || product.model === filters.model) &&
      (!filters.color || product.color === filters.color) &&
      (!filters.category || product.category === filters.category)
    );
  });

  useEffect(() => {
    fetchProducts(page);
  }, [page]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = { ...filters, [name]: value };
    setFilters(newFilters);
    fetchProducts(1, newFilters); // trigger re-fetch with new filters

    if (name === "category") {
      const query = new URLSearchParams();
      if (value) query.set("category", value);
      navigate(`/products?${query.toString()}`);
    }
  };

  useEffect(() => {
    if (categoryFilter) {
      setFilters((prev) => ({ ...prev, category: categoryFilter }));
    }
  }, [categoryFilter]);

  return (
    <PageWrapper>
      <Title>Ապրանքներ</Title>

      <FilterWrapper>
        <FilterGroup>
          <Label>Գին (մինչև)</Label>
          <Input
            type="number"
            name="price"
            placeholder="օր․ 10000"
            value={filters.price}
            onChange={handleChange}
          />
        </FilterGroup>

        <FilterGroup>
          <Label>Մոդել / Տեսակ</Label>
          <Select name="model" value={filters.model} onChange={handleChange}>
            <option value="">Բոլորը</option>
            {filterOptions.models.map((model) => (
              <option key={model} value={model}>
                {model}
              </option>
            ))}
          </Select>
        </FilterGroup>

        <FilterGroup>
          <Label>Գույն</Label>
          <Select name="color" value={filters.color} onChange={handleChange}>
            <option value="">Բոլորը</option>
            {filterOptions.colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </Select>
        </FilterGroup>

        <FilterGroup>
          <Label>Կատեգորիա</Label>
          <Select
            name="category"
            value={filters.category}
            onChange={handleChange}
          >
            <option value="">Բոլորը</option>
            {filterOptions.categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </Select>
        </FilterGroup>
      </FilterWrapper>

      <ProductsGrid>
        {filteredProducts.map((product) => (
          <ProductCard
            key={product._id || product.id}
            to={`/product/${product._id}`}
          >
            <ProductImage
              src={`http://localhost:3001/${product.image}`}
              alt={product.name}
            />
            <ProductName>{product.name}</ProductName>
            <ProductPrice>{product.price}</ProductPrice>
          </ProductCard>
        ))}
      </ProductsGrid>

      {/* Pagination controls */}
      <PaginationWrapper>
        <PaginationButton
          disabled={page <= 1}
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
        >
          Նախորդ
        </PaginationButton>
        <span>
          Էջ {page} / {totalPages}
        </span>
        <PaginationButton
          disabled={page >= totalPages}
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
        >
          Հաջորդ
        </PaginationButton>
      </PaginationWrapper>
    </PageWrapper>
  );
};
