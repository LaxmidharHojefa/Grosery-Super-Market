import { FaHeart, FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const ProductCard = ({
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
  isTrending,
  discount,
  isGridView,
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

  const stopEvent = (e) => {
    e.stopPropagation();
  };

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
    <>
      {isGridView && (
        <div className="relative box-border w-[312px] min-h-[340px] rounded-[10px] border border-[#E1E1E1] flex flex-col overflow-hidden">
          <div className={`flex flex-col h-full transition ${!inStock ? "opacity-60" : ""}`}>
            <div className="relative bg-[#F9F9F9] p-6 flex items-center justify-center h-[213px] rounded-tl-[10px] rounded-tr-[10px]">
              <img src={image} alt={title} style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }} />

              {isTrending && <span className="inline-block absolute top-4 left-4 rounded-[5px] bg-[#EF3F23] text-white py-[8px] px-[8px]">HOT</span>}
              {discount && <span className="inline-block absolute top-4 left-4 rounded-[5px] bg-[#33B44A] text-white py-[8px] px-[8px]">{discount}</span>}

              <button type="button" onClick={handleWishlist} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                {isWished ? <FaHeart className="text-red-500 size-5" /> : <CiHeart className="text-red-500 size-6" />}
              </button>
            </div>

            <div className="flex flex-col flex-1 pt-[18px] pl-[14px] pb-[19px] bg-[#F4F2F2] rounded-bl-[10px] rounded-br-[10px]">
              <div className="flex justify-between items-start">
                <h3 className="text-[17px] font-poppins font-bold">{title}</h3>

                <div className="text-right pt-[4px] pr-[14px] flex flex-col gap-0.5">
                  <p className="font-poppins font-bold text-[13px] leading-tight">${formattedPrice}<span> / {unit}</span></p>
                  {formattedOriginalPrice && (
                    <p className="font-poppins font-bold text-[11px] text-[#EF3F23] line-through leading-tight">${formattedOriginalPrice}<span> / {unit}</span></p>
                  )}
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

          {!inStock && (
            <div className="absolute inset-0 bg-[#B8B8B899] flex items-center justify-center z-10">
              <div className="px-6 py-3 text-[#EF3F23] border border-solid border-[#EF3F23] font-poppins font-semibold text-[14px] rounded-lg shadow-lg">Out Of Stock</div>
            </div>
          )}
        </div>
      )}

      {!isGridView && (
        <div className="max-w-[985px] flex">
          <div className="relative w-[338px] min-h-[243px] bg-[#F9F9F9] flex items-center justify-center">
            <img src={image} alt={title} style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }} />
            <button type="button" onClick={handleWishlist} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
              {isWished ? <FaHeart className="text-red-500 size-5" /> : <CiHeart className="text-red-500 size-6" />}
            </button>
          </div>
          <div className="bg-[#F4F2F2] w-full h-full pt-[25px] pl-[26px] pb-[24px]">
            <p className="font-jost font-bold text-[16px]">{title}</p>
            <p className="font-jost text-[14px] mt-[10px]">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <div className="flex items-center gap-1 mt-[10px]">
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
              <span className="font-poppins font-[12px] ml-[3px]">({reviews} Review)</span>
            </div>
            <span className="font-jost font-bold text-[14px] leading-tight mt-[11px] mr-[10px]">${formattedPrice}<span> / {unit}</span></span>
            <span className={`font-jost text-[11px] font-medium leading-tight ${inStock ? "text-green-600" : "text-red-500"}`}>{inStock ? "In Stock" : "Out of Stock"}</span>
            <div className="flex items-center gap-[15px] mt-[13px]">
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
      )}
    </>
  );
};

export default ProductCard;
