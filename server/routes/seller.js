import express from "express";

import {
  add_product,
  get_my_products,
  get_one_product_by_id,
  update_one_product_by_id,
  delete_one_product_by_id,
  getSellerOrders,
  admitOrder,
  deleteOrder,
  getSellerSales
} from "../controllers/seller.js";

import { upload } from "../middleware/uploads.js";

const router = express.Router();

router.post("/add_product", upload.single("image"), add_product);
router.get("/get_my_products", get_my_products);
router.get("/get_my_product/:id", get_one_product_by_id);
router.put("/update_my_product/:id", update_one_product_by_id);
router.delete("/delete_product/:id", delete_one_product_by_id);

router.get("/orders", getSellerOrders);
router.post("/orders/:index/admit", admitOrder);
router.delete("/orders/:index", deleteOrder);
router.get("/sales", getSellerSales);

export default router;
