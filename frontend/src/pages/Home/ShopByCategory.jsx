import React, { useEffect, useState } from "react";
import { categoryService } from "../../services/categoryService";
import { getImageUrl } from "../../services/image";

const ShopByCategory = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await categoryService.getCategories();
        setCategories(data);
      } catch (error) {
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="max-w-[1320px] mx-auto my-[50px] lg:my-[85px] px-4 lg:px-0">
      <h3 className="font-bold text-[36px] mb-[24px]">Shop By Category</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-[16px]">
        {categories.map((cat) => (
          <div key={cat._id} className="bg-[#f7f7f7] rounded-[12px] p-[16px] text-center">
            <img src={getImageUrl(cat.image)} alt={cat.name} className="w-[90px] h-[90px] mx-auto object-contain" />
            <p className="mt-[10px] font-medium">{cat.name}</p>
            <p className="text-[12px] text-[#7a7a7a]">{cat.totalItems} Items</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopByCategory;

