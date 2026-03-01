const Product = require("../models/product.model");
const Category = require("../models/category.model");
const asyncHandler = require("../middleware/asyncHandler");
const AppError = require("../middleware/appError");

const getAllProducts = asyncHandler(async (req, res) => {
  const {
    isDeal,
    isPopular,
    category,
    inStock,
    search,
    sort = "-createdAt",
    page = 1,
    limit = 12,
  } = req.query;

  const filter = { isActive: true };

  if (isDeal === "true") filter.isDeal = true;
  if (isPopular === "true") filter.isPopular = true;
  if (inStock === "true") filter.inStock = true;
  if (category) filter.categoryName = category;
  if (search) filter.name = { $regex: search, $options: "i" };

  const pageNumber = Number(page) || 1;
  const pageSize = Number(limit) || 12;
  const skip = (pageNumber - 1) * pageSize;

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(pageSize)
      .populate("category", "name"),
    Product.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page: pageNumber,
    totalPages: Math.ceil(total / pageSize),
    data: products,
  });
});

const getSingleProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate("category", "name");

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.status(200).json({ success: true, data: product });
});

const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    categoryName,
    price,
    oldPrice,
    unit,
    inStock,
    isPopular,
    badge,
    isDeal,
    dealEndTime,
    isActive,
  } = req.body;

  if (!req.file) {
    throw new AppError("Product image is required", 400);
  }

  const categoryDoc = await Category.findOne({ name: categoryName });
  if (!categoryDoc) {
    throw new AppError("Category not found", 400);
  }

  if (isDeal === "true" && !dealEndTime) {
    throw new AppError("dealEndTime is required when isDeal is true", 400);
  }

  const product = await Product.create({
    name,
    description,
    image: `/images/products/${req.file.filename}`,
    category: categoryDoc._id,
    categoryName,
    price,
    oldPrice,
    unit,
    inStock,
    isPopular,
    badge,
    isDeal,
    dealEndTime: isDeal === "true" ? dealEndTime : null,
    isActive,
  });

  res.status(201).json({ success: true, data: product });
});

const updateProduct = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };

  if (req.file) {
    updateData.image = `/images/products/${req.file.filename}`;
  }

  if (updateData.categoryName) {
    const categoryDoc = await Category.findOne({ name: updateData.categoryName });
    if (!categoryDoc) {
      throw new AppError("Category not found", 400);
    }
    updateData.category = categoryDoc._id;
  }

  const product = await Product.findByIdAndUpdate(req.params.id, updateData, { new: true });
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.status(200).json({ success: true, data: product });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.status(200).json({ success: true, message: "Product deleted successfully" });
});

const getPopularProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isPopular: true, isActive: true }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: products.length, data: products });
});

const getDealOfTheWeekProducts = asyncHandler(async (req, res) => {
  const now = new Date();

  const deals = await Product.find({
    isDeal: true,
    inStock: true,
    isActive: true,
    dealEndTime: { $gt: now },
  }).sort({ dealEndTime: 1 });

  res.status(200).json({ success: true, count: deals.length, data: deals });
});

module.exports = {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getPopularProducts,
  getDealOfTheWeekProducts,
};
