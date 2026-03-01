const Category = require("../models/category.model");
const asyncHandler = require("../middleware/asyncHandler");
const AppError = require("../middleware/appError");

const getAllCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: categories.length, data: categories });
});

const getCategoryById = asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category || !category.isActive) {
    throw new AppError("Category not found", 404);
  }
  res.status(200).json({ success: true, data: category });
});

const createCategory = asyncHandler(async (req, res) => {
  const { name, totalItems } = req.body;

  if (!req.file) {
    throw new AppError("Category image is required", 400);
  }

  const category = await Category.create({
    name,
    totalItems,
    image: `/images/categories/${req.file.filename}`,
  });

  res.status(201).json({ success: true, data: category });
});

const updateCategory = asyncHandler(async (req, res) => {
  const updateData = { ...req.body };
  if (req.file) {
    updateData.image = `/images/categories/${req.file.filename}`;
  }

  const category = await Category.findByIdAndUpdate(req.params.id, updateData, { new: true });
  if (!category) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json({ success: true, data: category });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) {
    throw new AppError("Category not found", 404);
  }

  res.status(200).json({ success: true, message: "Category deleted successfully" });
});

module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
