import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Product from "../models/product.js";

export const add_product = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const { name, price, category, description } = req.body;
    if (!name || !price || !req.file) {
      return res.status(400).json({ message: "Պակաս տվյալներ" });
    }

    const image = req.file.path;

    const newProduct = new Product({
      name,
      price,
      image,
      category,
      description,
      createdAt: new Date(),
      owner: user._id,
    });

    await newProduct.save();

    res.status(201).json({ message: "Ապրանքը հաջողությամբ ավելացվեց։" });
  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({ message: "Սերվերի սխալ։" });
  }
};

export const get_my_products = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "Օգտատերը չի գտնվել։" });
    }

    const products = await Product.find({ owner: user._id });
    res.status(200).json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Սխալ առաջացավ ձեր ապրանքները ստանալիս։" });
  }
};

export const get_one_product_by_id = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findById(id).populate("owner", "name email");
    if (!product) {
      return res.status(404).json({ message: "Ապրանքը չի գտնվել։" });
    }

    res.status(200).json({
      ...product.toObject(),
      sellerId: product.owner._id,
      sellerName: product.owner.name,
      sellerEmail: product.owner.email,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Սխալ առաջացավ ապրանքը ստանալիս։" });
  }
};

export const update_one_product_by_id = async (req, res) => {
  try {
    const { id } = req.params;
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user || user.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Ապրանքը չի գտնվել։" });
    }

    if (String(product.owner) !== String(user._id)) {
      return res
        .status(403)
        .json({ message: "Չեք կարող փոփոխել այս ապրանքը։" });
    }

    const { name, price, category, description } = req.body;

    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.category = category ?? product.category;
    product.description = description ?? product.description;

    await product.save();

    res.status(200).json({ message: "Ապրանքը հաջողությամբ փոփոխվեց։" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Սխալ առաջացավ ապրանքը փոփոխելիս։" });
  }
};

export const delete_one_product_by_id = async (req, res) => {
  try {
    console.log("fwrfwrfwr");

    console.log(req.params);

    const { id } = req.params;
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);
    if (!user || user.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Ապրանքը չի գտնվել։" });
    }

    if (String(product.owner) !== String(user._id)) {
      return res.status(403).json({ message: "Չեք կարող ջնջել այս ապրանքը։" });
    }

    await Product.findByIdAndDelete(id);

    res.status(200).json({ message: "Ապրանքը հաջողությամբ ջնջվեց։" });
  } catch (err) {
    console.error("❌ Error deleting product:", err);
    res.status(500).json({ message: "Սխալ առաջացավ ապրանքը ջնջելիս։" });
  }
};

export const getSellerOrders = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await User.findById(decoded.id);

    if (!seller || seller.role !== "seller") {
      return res
        .status(403)
        .json({ message: "Միայն վաճառողները կարող են տեսնել պատվերները։" });
    }

    res.status(200).json({ orders: seller.orders });
  } catch (err) {
    console.error("❌ Error fetching seller orders:", err);
    res.status(500).json({ message: "Սխալ առաջացավ պատվերները ստանալիս։" });
  }
};

export const admitOrder = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await User.findById(decoded.id);

    if (!seller || seller.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const orderIndex = parseInt(req.params.index);
    if (
      isNaN(orderIndex) ||
      orderIndex < 0 ||
      orderIndex >= seller.orders.length
    ) {
      return res.status(400).json({ message: "Սխալ ինդեքս։" });
    }

    const order = seller.orders[orderIndex];
    seller.sales.push(order); // Add to sales
    seller.orders.splice(orderIndex, 1); // Remove from orders

    await seller.save();

    res.status(200).json({ message: "Պատվերը հաստատված է։" });
  } catch (err) {
    console.error("❌ Error admitting order:", err);
    res.status(500).json({ message: "Սխալ առաջացավ։" });
  }
};

export const deleteOrder = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await User.findById(decoded.id);

    if (!seller || seller.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const orderIndex = parseInt(req.params.index);
    if (
      isNaN(orderIndex) ||
      orderIndex < 0 ||
      orderIndex >= seller.orders.length
    ) {
      return res.status(400).json({ message: "Սխալ ինդեքս։" });
    }

    seller.orders.splice(orderIndex, 1);
    await seller.save();

    res.status(200).json({ message: "Պատվերը ջնջված է։" });
  } catch (err) {
    console.error("❌ Error deleting order:", err);
    res.status(500).json({ message: "Սխալ առաջացավ։" });
  }
};

export const getSellerSales = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const seller = await User.findById(decoded.id);

    if (!seller || seller.role !== "seller") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    res.status(200).json(seller.sales.reverse()); // 👈 return sales array
  } catch (err) {
    console.error("❌ Error fetching sales:", err);
    res.status(500).json({ message: "Սխալ առաջացավ վաճառքները ստանալիս։" });
  }
};
