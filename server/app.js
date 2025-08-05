import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import cors from "cors";
import cookieParser from "cookie-parser";

import mailsRoutes from "./routes/mails.js";
import sellerRoutes from "./routes/seller.js";
import ProductRoutes from "./routes/products.js";
import cutomerRoutes from "./routes/customer.js"

dotenv.config();

const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/auth", authRoutes);
app.use("/mail", mailsRoutes);
app.use("/seller", sellerRoutes);
app.use("/product", ProductRoutes);
app.use("/customer", cutomerRoutes);
``
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("mongo db is connected  ");
  })
  .catch((err) => console.log(err));

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
