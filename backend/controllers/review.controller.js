const Review = require("../models/review.model");
const Product = require("../models/product.model");
const asyncHandler = require("../middleware/asyncHandler");
const AppError = require("../middleware/appError");

const addReview = asyncHandler(async (req, res) => {
  const { id: productId } = req.params;
  const { rating, comment } = req.body;
  const numericRating = Number(rating);

  if (Number.isNaN(numericRating) || numericRating <= 0 || numericRating > 5) {
    throw new AppError("Rating must be between 0.1 and 5", 400);
  }

  const product = await Product.findById(productId);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const review = await Review.create({
    product: productId,
    user: req.user?._id,
    rating: numericRating,
    comment: comment || "",
  });

  const populatedReview = await Review.findById(review._id).populate("user", "firstName lastName email");

  const oldCount = product.reviews || 0;
  const oldRating = product.rating || 0;
  const newCount = oldCount + 1;
  product.reviews = newCount;
  product.rating = (oldRating * oldCount + numericRating) / newCount;
  await product.save();

  res.status(201).json({
    success: true,
    review: populatedReview,
    product: {
      _id: product._id,
      rating: product.rating,
      reviews: product.reviews,
    },
  });
});

const getReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.id })
    .sort({ createdAt: -1 })
    .populate("user", "firstName lastName email");

  res.status(200).json({ success: true, count: reviews.length, data: reviews });
});

module.exports = {
  addReview,
  getReviews,
};
