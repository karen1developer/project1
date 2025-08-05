import mongoose from "mongoose";
import bcrypt from "bcrypt";

const saleSchema = new mongoose.Schema({
  productName: String,
  quantity: Number,
  unitPrice: Number,
  totalPrice: Number,
  buyerName: String,
  buyerEmail: String,
  date: Date,
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: String,
    role: { type: String, enum: ["customer", "seller"], required: true },
    password: { type: String, required: true },
    sales: [saleSchema],
    sellings: [saleSchema],
    busket: { type: Array },
    orders: { type: Array },
    emailVerificationCode: String,
    emailVerificationExpires: Date,
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

export default mongoose.model("User", userSchema);
