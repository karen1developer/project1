import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Product from "../models/product.js";

export const add_to_busket = async (req, res) => {
  console.log("fwrf");

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  console.log(token);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "customer") {
      return res
        .status(403)
        .json({ message: "Միայն հաճախորդները կարող են ավելացնել զամբյուղ։" });
    }

    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({ message: "Պակասում է ապրանքի ID։" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Ապրանքը չի գտնվել։" });
    }

    const index = user.busket.findIndex(
      (item) => String(item.productId) === String(productId)
    );

    if (index !== -1) {
      user.busket[index].quantity += 1;
    } else {
      user.busket.push({ productId: product._id, quantity: 1 });
      console.log(user.busket);
    }

    await user.save();

    res.status(200).json({ message: "Ապրանքը ավելացվել է զամբյուղ։" });
  } catch (err) {
    console.error("❌ Error adding to busket:", err);
    res.status(500).json({ message: "Սերվերի սխալ։" });
  }
};

export const get_cart = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "customer") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const populatedCart = await Promise.all(
      user.busket.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) return null;
        return {
          productId: item.productId,
          quantity: item.quantity,
          name: product.name,
          price: product.price,
          image: product.image,
        };
      })
    );

    res.status(200).json({ cart: populatedCart.filter(Boolean) });
  } catch (err) {
    console.error("Error fetching cart:", err);
    res.status(500).json({ message: "Սխալ առաջացավ զամբյուղը ստանալիս։" });
  }
};

export const remove_from_cart = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  const { productId } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "customer") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    user.busket = user.busket.filter(
      (item) => String(item.productId) !== String(productId)
    );

    await user.save();

    const populatedCart = await Promise.all(
      user.busket.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) return null;
        return {
          productId: item.productId,
          quantity: item.quantity,
          name: product.name,
          price: product.price,
        };
      })
    );

    res.status(200).json({ cart: populatedCart.filter(Boolean) });
  } catch (err) {
    console.error("Error removing from cart:", err);
    res.status(500).json({ message: "Սխալ առաջացավ ապրանքը հեռացնելիս։" });
  }
};

export const update_cart_quantity = async (req, res) => {
  console.log("okokjokok");

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }

  const token = authHeader.split(" ")[1];
  const { productId, action } = req.body; // action = "increase" | "decrease"

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.role !== "customer") {
      return res.status(403).json({ message: "Թույլատրված չէ։" });
    }

    const itemIndex = user.busket.findIndex(
      (item) => String(item.productId) === String(productId)
    );

    if (itemIndex === -1) {
      return res.status(404).json({ message: "Ապրանքը զամբյուղում չէ։" });
    }

    console.log(action);

    if (action === "increase") {
      console.log("Before Increase:", user.busket[itemIndex].quantity);
      user.busket[itemIndex].quantity += 1;
      console.log("After Increase:", user.busket[itemIndex].quantity);
    } else if (action === "decrease") {
      console.log("Before Decrease:", user.busket[itemIndex].quantity);
      user.busket[itemIndex].quantity -= 1;
      if (user.busket[itemIndex].quantity <= 0) {
        console.log("Removing item from cart");
        user.busket.splice(itemIndex, 1);
      } else {
        console.log("After Decrease:", user.busket[itemIndex].quantity);
      }
    }

    user.markModified("busket");
    await user.save();

    const populatedCart = await Promise.all(
      user.busket.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) return null;
        return {
          productId: item.productId,
          quantity: item.quantity,
          name: product.name,
          price: product.price,
          image: product.image,
        };
      })
    );

    res.status(200).json({ cart: populatedCart.filter(Boolean) });
  } catch (err) {
    console.error("Error updating cart:", err);
    res.status(500).json({ message: "Սխալ առաջացավ քանակը փոփոխելիս։" });
  }
};

export const placeOrder = async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Մուտք գործելը պարտադիր է։" });
  }
  const token = authHeader.split(" ")[1];

  try {
    // Decode and find user
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const customer = await User.findById(decoded.id);
    if (!customer || customer.role !== "customer") {
      return res
        .status(403)
        .json({ message: "Միայն հաճախորդները կարող են պատվեր կատարել։" });
    }

    if (!customer.busket || customer.busket.length === 0) {
      return res.status(400).json({ message: "Զամբյուղը դատարկ է։" });
    }

    const busketDetails = await Promise.all(
      customer.busket.map(async (item) => {
        const product = await Product.findById(item.productId).populate(
          "owner"
        );
        if (!product) return null;

        return {
          product,
          quantity: item.quantity,
        };
      })
    );

    const validBusketItems = busketDetails.filter(Boolean);

    if (validBusketItems.length === 0) {
      return res
        .status(400)
        .json({ message: "Զամբյուղում գտնված ապրանքները դաշտեր չեն։" });
    }

    const orderDate = new Date();

    for (const item of validBusketItems) {
      const { product, quantity } = item;

      const totalPrice = product.price * quantity;

      const saleRecord = {
        productName: product.name,
        quantity,
        unitPrice: product.price,
        totalPrice,
        buyerName: customer.name,
        buyerEmail: customer.email,
        buyerPhone: customer.phone,
        date: orderDate,
      };

      // Add sale to customer's sales (products customer bought)
      customer.sales.push(saleRecord);

      // Add order to seller's orders array
      const seller = await User.findById(product.owner._id);
      if (!seller) continue;

      seller.orders.push({
        productName: product.name,
        quantity,
        unitPrice: product.price,
        totalPrice,
        buyerName: customer.name,
        buyerEmail: customer.email,
        date: orderDate,
      });
      seller.orders.reverse();

      await seller.save();
    }

    // Save customer's order history also (if you want orders array for customer, else skip)
    customer.orders.push({
      date: orderDate,
      items: validBusketItems.map((item) => ({
        productId: item.product._id,
        productName: item.product.name,
        quantity: item.quantity,
        unitPrice: item.product.price,
        totalPrice: item.product.price * item.quantity,
      })),
    });

    // Clear customer's busket after ordering
    customer.busket = [];

    await customer.save();

    res.status(200).json({ message: "Պատվերը հաջողությամբ կատարվեց։" });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ message: "Սերվերի սխալ։" });
  }
};
