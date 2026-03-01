import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaSearch, FaRegUser, FaBars } from "react-icons/fa";
import { CiHeart, CiGrid41 } from "react-icons/ci";
import { IoCart } from "react-icons/io5";
import { useCart } from "../context/CartContext";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();

  return (
    <header className="relative w-full min-w-full">
      <div className="hidden lg:block">
        <div className="flex items-center h-[70px] border-b border-[#3A3A3A4D] px-[30px]">
          <Link to="/">
            <img src="/assets/header/grosary.png" alt="logo" className="h-[44px]" />
          </Link>

          <div className="relative flex items-center w-[270px] h-[40px] rounded-[8px] bg-[#3a3a3a0d] ml-[20px]">
            <input
              type="text"
              placeholder="Search For Products..."
              className="w-full px-[13px] text-[12px] bg-transparent outline-none"
            />
            <FaSearch className="absolute right-[10px]" />
          </div>

          <div className="ml-auto flex items-center">
            <img src="/assets/header/mobile 1.png" alt="mobile" />
            <a href="tel:+11800000000" className="ml-[10px]">+1 1800-000-000</a>

            <img src="/assets/header/offers.png" alt="offers" className="ml-[25px]" />
            <span className="ml-[10px]">Offers</span>

            <button className="ml-[20px] w-10 h-10 rounded-full bg-[#EF3F234D] flex items-center justify-center">
              <CiHeart className="size-6" />
            </button>

            <Link to="/myaccount" className="ml-[22px] mr-[21px]">
              <FaRegUser className="cursor-pointer" />
            </Link>
          </div>
        </div>

        <div className="flex items-center h-[60px] border-b border-[#3A3A3A4D]">
          <div className="flex items-center h-full border-r border-[#3A3A3A4D] px-[20px]">
            <CiGrid41 className="size-4" />
            <span className="ml-[10px]">Select Categories</span>
          </div>

          <nav className="ml-[24px] flex items-center gap-[20px]">
            <Link to="/">Home</Link>
            <Link to="/shop">Shop</Link>

            <div className="relative inline-block group">
              <button className="bg-transparent border-none cursor-pointer">Pages &#9662;</button>

              <div className="absolute hidden group-hover:block bg-[#f9f9f9] min-w-[160px] shadow-[0_8px_16px_rgba(0,0,0,0.2)] z-10">
                <Link to="/about" className="block px-[16px] py-[12px] hover:bg-[#ddd]">About</Link>
                <Link to="/checkout" className="block px-[16px] py-[12px] hover:bg-[#ddd]">Checkout</Link>
                <Link to="/cart" className="block px-[16px] py-[12px] hover:bg-[#ddd]">Cart</Link>
                <Link to="/myaccount" className="block px-[16px] py-[12px] hover:bg-[#ddd]">My Account</Link>
                <Link to="/blog" className="block px-[16px] py-[12px] hover:bg-[#ddd]">Blog</Link>
                <Link to="/contact" className="block px-[16px] py-[12px] hover:bg-[#ddd]">Contact</Link>
              </div>
            </div>

            <Link to="/contact">Contact</Link>
          </nav>

          <div className="ml-auto w-[150px] h-full bg-[#EF3F23] flex items-center justify-center text-white">
            <IoCart className="mr-2" />
            Cart ({cartCount})
          </div>
        </div>
      </div>

      <div className="lg:hidden relative">
        <div className="flex items-center justify-between h-[60px] px-4 border-b">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <FaBars className="size-6" />
          </button>

          <img src="/assets/header/grosary.png" alt="logo" className="h-8" />

          <div className="flex gap-4">
            <IoCart className="size-6" />
            <Link to="/myaccount">
              <FaRegUser className="size-6" />
            </Link>
          </div>
        </div>

        <div className="relative h-[50px] border-b px-4">
          <input
            type="text"
            placeholder="Search For Products..."
            className="w-full h-full outline-none"
          />
          <FaSearch className="absolute right-4 top-1/2 -translate-y-1/2" />
        </div>

        {isMobileMenuOpen && (
          <div className="absolute left-0 w-full bg-white shadow-lg z-50">
            <Link className="block px-4 py-3 border-b" to="/">Home</Link>
            <Link className="block px-4 py-3 border-b" to="/about">About</Link>
            <Link className="block px-4 py-3 border-b" to="/shop">Shop</Link>
            <Link className="block px-4 py-3 border-b" to="/blog">Blog</Link>
            <Link className="block px-4 py-3 border-b" to="/cart">Cart</Link>
            <Link className="block px-4 py-3 border-b" to="/checkout">Checkout</Link>
            <Link className="block px-4 py-3" to="/contact">Contact</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
