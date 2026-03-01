import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import { IoGridSharp } from "react-icons/io5";
import { IoIosList } from "react-icons/io";
import ProductCard from "../../components/ProductCard";
import { categoryService } from "../../services/categoryService";
import { productService } from "../../services/productService";
import { getImageUrl } from "../../services/image";

const Shop = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isGridView, setIsGridView] = useState(true);
  const [categories, setCategories] = useState([]);
  const [productsData, setProductsData] = useState({ data: [], total: 0, totalPages: 1, page: 1 });

  const currentPage = Number(searchParams.get("page") || 1);
  const activeCategory = searchParams.get("category") || "";
  const itemsPerPage = isGridView ? 12 : 5;

  useEffect(() => {
    categoryService.getCategories().then(setCategories).catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await productService.getProducts({
        page: currentPage,
        limit: itemsPerPage,
        category: activeCategory || undefined,
      });
      setProductsData(data);
    };

    fetchProducts().catch(() => setProductsData({ data: [], total: 0, totalPages: 1, page: 1 }));
  }, [currentPage, activeCategory, itemsPerPage]);

  const handlePageChange = (page) => {
    if (page < 1 || page > productsData.totalPages) return;
    const next = new URLSearchParams(searchParams);
    next.set("page", page.toString());
    setSearchParams(next);
  };

  const handleCategoryChange = (categoryName) => {
    const next = new URLSearchParams(searchParams);
    if (categoryName) {
      next.set("category", categoryName);
    } else {
      next.delete("category");
    }
    next.set("page", "1");
    setSearchParams(next);
  };

  const pageNumbers = useMemo(() => {
    const pages = [];
    for (let i = 1; i <= productsData.totalPages; i += 1) pages.push(i);
    return pages.slice(0, 6);
  }, [productsData.totalPages]);

  return (
    <>
      <div className="bg-[#F6F6F699] py-[30px] mx-auto px-[30px] lg:px-[298px]">
        <Link to="/" className="text-[#33B44A] font-semibold text-[16px]">Home</Link>
        <span className="font-semibold text-[18px]"> | Shop</span>
      </div>

      <div className="flex flex-col lg:flex-row mt-[40px] lg:mt-[60px] max-w-[1322px] mx-auto gap-[28px] px-4 lg:px-0">
        <div className="w-full lg:max-w-[309px]">
          <div className="flex justify-between border-b border-[#3A3A3A] pb-[13px]">
            <h3 className="font-bold text-[18px]">FILTER</h3>
            <button onClick={() => handleCategoryChange("")} className="font-medium text-[14px] text-[#33B44A] cursor-pointer">CLEAR ALL</button>
          </div>

          <div className="mt-[20px] border-b border-[#3A3A3A] pb-[19px]">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-[16px]">Product Categories</h3>
              <FaPlus className="size-[15px]" />
            </div>

            {categories.map((cat) => (
              <button key={cat._id} onClick={() => handleCategoryChange(cat.name)} className={`flex justify-between w-full mt-[12px] text-left cursor-pointer ${activeCategory === cat.name ? "text-[#33B44A]" : ""}`}>
                <span>{cat.name}</span>
                <span className="text-[12px] text-[#9E9E9E]">({cat.totalItems})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-[986px] w-full">
          <div className="flex justify-between items-center">
            <span>Showing {productsData.data.length} of {productsData.total} Results</span>
            <div className="flex items-center">
              <button onClick={() => setIsGridView(true)} className={`p-[10px] border rounded-[5px] mr-[15px] cursor-pointer ${isGridView ? "bg-[#3A3A3A] text-white" : "bg-white"}`}><IoGridSharp className="size-[20px]" /></button>
              <button onClick={() => setIsGridView(false)} className={`p-[10px] border rounded-[5px] mr-[20px] cursor-pointer ${!isGridView ? "bg-[#3A3A3A] text-white" : "bg-white"}`}><IoIosList className="size-[20px]" /></button>
            </div>
          </div>

          <div className={`grid gap-[24px] mt-[40px] grid-cols-1 lg:${isGridView ? "grid-cols-3" : "grid-cols-1"} place-items-center`}>
            {productsData.data.map((product) => (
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
                  isGridView={isGridView}
                  isTrending={(product.badge || "").toLowerCase().includes("hot")}
                  discount={(product.badge || "").includes("%") ? product.badge : null}
                />
              </div>
            ))}
          </div>

          <div className="flex justify-center items-center gap-[6px] mt-[50px]">
            <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage <= 1} className="bg-[#EDEDED] px-[11px] py-[6.6px] rounded-[12px] disabled:opacity-50 cursor-pointer">Prev</button>
            {pageNumbers.map((page) => (
              <button key={page} onClick={() => handlePageChange(page)} className={`rounded-[50px] w-[36px] h-[36px] cursor-pointer ${currentPage === page ? "bg-[#33B44A] text-white" : "bg-[#EDEDED]"}`}>{page}</button>
            ))}
            <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage >= productsData.totalPages} className="bg-[#33B44A] px-[11px] py-[6.6px] rounded-[12px] text-white disabled:opacity-50 cursor-pointer">Next</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;

