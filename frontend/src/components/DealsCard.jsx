import { FaHeart, FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const DealsCard = ({
  productId,
  image,
  imageWidth,
  imageHeight,
  title,
  price,
  originalPrice,
  unit,
  rating,
  reviews,
  inStock,
  quantity,
}) => {
  const {
    getQuantity,
    incrementQty,
    decrementQty,
    toggleWishlist,
    addToCart,
    wishlist,
  } = useCart();

  const currentQty = getQuantity(productId, quantity || 1);
  const isWished = Boolean(productId && wishlist[productId]);
  const formattedPrice = Number(price || 0).toFixed(2);
  const formattedOriginalPrice = originalPrice ? Number(originalPrice).toFixed(2) : null;

  const stopEvent = (e) => e.stopPropagation();

  const handleDecrease = (e) => {
    stopEvent(e);
    decrementQty(productId);
  };

  const handleIncrease = (e) => {
    stopEvent(e);
    incrementQty(productId);
  };

  const handleWishlist = (e) => {
    stopEvent(e);
    toggleWishlist(productId);
  };

  const handleAddToCart = (e) => {
    stopEvent(e);
    if (!inStock) return;
    addToCart(productId, currentQty);
  };

  return (
    <div className="relative box-border max-w-[424px] min-h-[340px] rounded-[10px] border border-[#E1E1E1] flex flex-col overflow-hidden">
      <div className="relative bg-[#F9F9F9] p-6 flex items-center justify-center h-[213px] rounded-tl-[10px] rounded-tr-[10px]">
        <img src={image} alt={title} style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }} />

        <button type="button" onClick={handleWishlist} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
          {isWished ? <FaHeart className="text-red-500 size-5" /> : <CiHeart className="text-red-500 size-6" />}
        </button>
      </div>

      <div className="flex items-center justify-center bg-[#D4DED6] h-[57px]">
        <div className="flex flex-col items-center mx-[20px] my-[14px]"><span className="text-xl font-bold">05</span><span className="font-poppins text-[12px] font-medium mt-[-4px]">Days</span></div>
        <div className="flex flex-col items-center px-[20px] my-[14px]"><span className="text-xl font-bold">11</span><span className="text-xs font-medium mt-[-4px]">Hours</span></div>
        <div className="flex flex-col items-center mx-[20px] my-[14px]"><span className="text-xl font-bold">28</span><span className="text-xs font-medium mt-[-4px]">Minutes</span></div>
        <div className="flex flex-col items-center mx-[20px] my-[14px]"><span className="text-xl font-bold">45</span><span className="text-xs font-medium mt-[-4px]">Seconds</span></div>
      </div>

      <div className="flex flex-col flex-1 pt-[18px] pl-[14px] pb-[19px] bg-[#F4F2F2] rounded-bl-[10px] rounded-br-[10px]">
        <div className="flex justify-between items-start">
          <h3 className="text-[17px] font-poppins font-bold">{title}</h3>

          <div className="text-right pt-[4px] pr-[14px] flex flex-col gap-0.5">
            <p className="font-poppins font-bold text-[13px] leading-tight">${formattedPrice}<span> / {unit}</span></p>
            {formattedOriginalPrice && <p className="font-poppins font-bold text-[11px] text-[#EF3F23] line-through leading-tight">${formattedOriginalPrice}<span> / {unit}</span></p>}
            <span className={`font-poppins text-[10px] font-medium leading-tight ${inStock ? "text-green-600" : "text-red-500"}`}>{inStock ? "In Stock" : "Out of Stock"}</span>
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => {
              const starValue = i + 1;
              return (
                <div key={i} className="relative w-[12px] h-[12px]">
                  <FaStar className="absolute text-[#D4DED6] size-[12px]" />
                  {rating >= starValue && <FaStar className="absolute text-[#33B44A] size-[12px]" />}
                  {rating >= starValue - 0.5 && rating < starValue && (
                    <div className="absolute overflow-hidden w-1/2 h-full"><FaStar className="text-[#33B44A] size-[12px]" /></div>
                  )}
                </div>
              );
            })}
          </div>
          <span className="font-poppins font-[12px]">({reviews} Review)</span>
        </div>

        <div className="flex-1" />

        <div className="flex justify-between items-center pt-2">
          <div className="flex items-center w-[97px] h-[34px] bg-[#EDEDED] rounded-[8px] shadow-[#3A3A3A40] shadow-[0px_1px_4px_0px_rgba(58,58,58,0.25)]">
            <button type="button" onClick={handleDecrease} className="px-3 py-3 cursor-pointer">-</button>
            <span className="px-3">{currentQty}</span>
            <button type="button" onClick={handleIncrease} className="px-3 py-3 cursor-pointer">+</button>
          </div>

          <button type="button" onClick={handleAddToCart} disabled={!inStock} className="flex items-center gap-2 px-4 py-2 mr-[14px] border border-[#33B44A] text-[#33B44A] text-[14px] rounded-lg font-poppins font-medium hover:bg-green-600 hover:text-white transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-50">
            <IoCartOutline className="text-lg" />
            Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default DealsCard;
