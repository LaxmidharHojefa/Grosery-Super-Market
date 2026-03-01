import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DealsCard from "../../components/DealsCard";
import { productService } from "../../services/productService";
import { getImageUrl } from "../../services/image";

const DealOfWeek = () => {
  const navigate = useNavigate();
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const data = await productService.getDealProducts();
        setDeals(data.slice(0, 3));
      } catch (error) {
        setDeals([]);
      }
    };

    fetchDeals();
  }, []);

  return (
    <div className="max-w-[1322px] mx-auto">
      <h3 className="font-bold text-[36px] ml-[22px] lg:ml-0">Deal Of The Week</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 place-items-center lg:place-items-start mt-[44px] gap-[24px]">
        {deals.map((item) => (
          <div key={item._id} onClick={() => navigate(`/product/${item._id}`)} className="cursor-pointer">
            <DealsCard
              productId={item._id}
              image={getImageUrl(item.image)}
              imageHeight={170}
              imageWidth={170}
              title={item.name}
              price={item.price}
              originalPrice={item.oldPrice}
              unit={item.unit}
              rating={item.rating}
              reviews={item.reviews}
              inStock={item.inStock}
              quantity={1}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealOfWeek;

