import express from "express";
import {
  add_to_busket,
  get_cart,
  placeOrder,
  remove_from_cart,
  update_cart_quantity,
} from "../controllers/customer.js";

const router = express.Router();

router.post("/add-to-busket", add_to_busket);
router.get("/cart", get_cart);
router.post("/cart/remove", remove_from_cart);
router.patch("/cart/update-quantity", update_cart_quantity);
router.post("/order", placeOrder);

export default router;
