import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { productService } from "../services/productService";
import { getImageUrl } from "../services/image";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const { getQuantity, incrementQty, decrementQty, addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const currentQty = getQuantity(id, 1);

  useEffect(() => {
    const fetchData = async () => {
      const [productData, reviewData] = await Promise.all([
        productService.getProductById(id),
        productService.getReviews(id),
      ]);
      setProduct(productData);
      setReviews(reviewData);
    };

    fetchData().catch(() => {
      setProduct(null);
      setReviews([]);
    });
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    const response = await productService.addReview(id, reviewForm);
    setReviews((prev) => [response.review, ...prev]);
    if (response.product) {
      setProduct((prev) => ({ ...prev, rating: response.product.rating, reviews: response.product.reviews }));
    }
    setReviewForm({ rating: 5, comment: "" });
  };

  if (!product) return <div className="text-center py-20">Product not found</div>;

  return (
    <>
      <div className="bg-[#F6F6F699] py-[30px] mx-auto px-[30px] lg:px-[298px]">
        <Link to="/" className="text-[#33B44A] font-semibold text-[16px]">Home</Link>
        <span className="font-semibold text-[18px]"> | {product.name}</span>
      </div>

      <div className="max-w-[1322px] mx-auto px-4 lg:px-0 py-[50px]">
        <div className="flex flex-col lg:flex-row gap-[30px]">
          <div className="w-full lg:w-[536px]">
            <div className="h-[320px] flex items-center justify-center bg-[#EDEDED] rounded-[10px]">
              <img src={getImageUrl(product.image)} alt={product.name} className="max-h-[250px] object-contain" />
            </div>
          </div>

          <div className="flex-1">
            <h1 className="text-[36px] font-bold">{product.name}</h1>
            <p className="mt-[14px] text-[24px] text-[#33B44A] font-bold">${Number(product.price).toFixed(2)} <span className="text-[#3A3A3A] text-[18px]">/ {product.unit}</span></p>
            <p className="mt-[8px]">Category: <span className="text-[#33B44A]">{product.categoryName}</span></p>
            <p className="mt-[8px]">Availability: <span className={product.inStock ? "text-green-600" : "text-red-500"}>{product.inStock ? "In Stock" : "Out Of Stock"}</span></p>

            <div className="flex items-center gap-[8px] mt-[12px]">
              <FaStar className="text-[#33B44A]" />
              <span>{Number(product.rating || 0).toFixed(1)} ({product.reviews || 0} Reviews)</span>
            </div>

            <p className="mt-[16px] text-[#555]">{product.description || "Fresh grocery product from our latest collection."}</p>

            <div className="flex items-center gap-[12px] mt-[20px]">
              <div className="flex items-center w-[97px] h-[34px] bg-[#EDEDED] rounded-[8px] shadow-[#3A3A3A40] shadow-[0px_1px_4px_0px_rgba(58,58,58,0.25)]">
                <button type="button" onClick={() => decrementQty(id)} className="px-3 py-3 cursor-pointer">-</button>
                <span className="px-3">{currentQty}</span>
                <button type="button" onClick={() => incrementQty(id)} className="px-3 py-3 cursor-pointer">+</button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(id, currentQty)}
                disabled={!product.inStock}
                className="flex items-center gap-2 px-4 py-2 border border-[#33B44A] text-[#33B44A] text-[14px] rounded-lg font-poppins font-medium hover:bg-green-600 hover:text-white transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
              >
                <IoCartOutline className="text-lg" />
                Cart
              </button>
            </div>
          </div>
        </div>

        <div className="mt-[50px]">
          <h2 className="text-[26px] font-semibold mb-[20px]">Customer Reviews</h2>

          {isAuthenticated ? (
            <form onSubmit={submitReview} className="bg-[#f7f7f7] rounded-[10px] p-[16px] mb-[20px]">
              <div className="flex gap-[12px] items-center">
                <label>Rating</label>
                <input type="range" min="1" max="5" step="0.1" value={reviewForm.rating} onChange={(e) => setReviewForm((prev) => ({ ...prev, rating: Number(e.target.value) }))} />
                <span>{reviewForm.rating}</span>
              </div>
              <textarea value={reviewForm.comment} onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))} placeholder="Write your review" className="w-full border rounded-[8px] p-[10px] mt-[10px]" rows={4} />
              <button type="submit" className="mt-[10px] bg-[#33B44A] text-white px-[18px] py-[8px] rounded-[8px]">Post Review</button>
            </form>
          ) : (
            <p className="mb-[20px] text-[#777]">Login to post a review.</p>
          )}

          <div className="space-y-[12px]">
            {reviews.map((review) => (
              <div key={review._id} className="border rounded-[10px] p-[14px]">
                <div className="flex justify-between">
                  <p className="font-semibold">{review.user ? `${review.user.firstName || ""} ${review.user.lastName || ""}`.trim() : "Anonymous"}</p>
                  <p>{Number(review.rating).toFixed(1)} / 5</p>
                </div>
                <p className="text-[14px] mt-[6px] text-[#666]">{review.comment || "No comment"}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;

