const express = require("express");
const upload = require("../middleware/upload");
const {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getPopularProducts,
  getDealOfTheWeekProducts,
} = require("../controllers/product.controller");
const { addReview, getReviews } = require("../controllers/review.controller");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllProducts);
router.get("/popular", getPopularProducts);
router.get("/deals", getDealOfTheWeekProducts);

router.get("/:id/reviews", getReviews);
router.post("/:id/reviews", protect, addReview);

router.get("/:id", getSingleProduct);
router.post("/", upload.single("image"), createProduct);
router.put("/:id", upload.single("image"), updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
