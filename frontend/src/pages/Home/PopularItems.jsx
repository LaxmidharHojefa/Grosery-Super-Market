import React, { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import { useNavigate } from "react-router-dom";
import { productService } from "../../services/productService";
import { getImageUrl } from "../../services/image";

const PopularItems = ({ limit = 8 }) => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getPopularProducts();
        setProducts(data.slice(0, limit));
      } catch (error) {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit]);

  if (loading) {
    return <div className="my-[50px] text-center">Loading popular items...</div>;
  }

  return (
    <div className="my-[50px] lg:my-[80px] max-w-[1322px] mx-auto">
      <h3 className="text-[36px] font-bold ml-[22px] lg:ml-0">Popular Items</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-[24px] md:gap-x-[24px] lg:gap-x-[24px] place-items-center mt-[44px]">
        {products.map((product) => (
          <div key={product._id} onClick={() => navigate(`/product/${product._id}`)} className="cursor-pointer">
            <ProductCard
              productId={product._id}
              image={getImageUrl(product.image)}
              imageHeight={170}
              imageWidth={170}
              title={product.name}
              price={product.price}
              originalPrice={product.oldPrice}
              unit={product.unit}
              rating={product.rating}
              reviews={product.reviews}
              inStock={product.inStock}
              quantity={1}
              isGridView
              isTrending={(product.badge || "").toLowerCase().includes("hot")}
              discount={(product.badge || "").includes("%") ? product.badge : null}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularItems;

