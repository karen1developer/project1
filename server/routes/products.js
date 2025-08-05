import {
  getProducts,
  getProductById,
  getTopCategories,
  getPaginatedProducts,
  getProductsByCategory,
  getFilterOptions
} from "../controllers/product.js";


import express from "express";

const router = express.Router();

router.get("/get-all-products", getProducts);
router.get("/get-product-by-id/:id", getProductById);

router.get("/top-categories", getTopCategories);
router.get("/paginated", getPaginatedProducts);

router.get('/get-by-categorie', getProductsByCategory)
router.get('/filters', getFilterOptions)

export default router;
