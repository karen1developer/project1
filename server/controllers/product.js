import Product from "../models/product.js";

export const getProducts = async (_, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Product.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getPaginatedProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 20;
    const skip = (page - 1) * limit;

    const { price, category, model, color } = req.query;

    const filter = {};
    if (price) filter.price = { $lte: parseInt(price) };
    if (category) filter.category = category;
    if (model) filter.model = model;
    if (color) filter.color = color;

    const products = await Product.find(filter).skip(skip).limit(limit);
    const total = await Product.countDocuments(filter);

    res.status(200).json({
      page,
      totalPages: Math.ceil(total / limit),
      totalItems: total,
      products,
    });
  } catch (err) {
    console.error("Pagination Error:", err);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

export const getTopCategories = async (_, res) => {
  try {
    const categories = await Product.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          image: { $first: "$image" },
        },
      },
      {
        $addFields: {
          image: {
            $replaceAll: {
              input: "$image",
              find: "\\",
              replacement: "/",
            },
          },
        },
      },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getProductsByCategory = async (req, res) => {
  const { category } = req.params;

  try {
    const products = await Product.find({ category });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getFilterOptions = async (_, res) => {
  try {
    const categories = await Product.distinct("category");
    const models = await Product.distinct("model");
    const colors = await Product.distinct("color");

    res.status(200).json({ categories, models, colors });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
