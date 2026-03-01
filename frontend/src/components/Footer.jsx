// import React from "react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedin,
// } from "react-icons/fa6";
// import { Link } from 'react-router-dom';

// const Footer = () => {
//   return (
//     <>
//       <div className="mt-[85px] pt-[45px] pb-[20px] bg-[#33B44A]/20">
//         <div className="flex max-w-[1320px] mx-auto">
//           <div className="flex flex-col">
//             <div className="flex flex-col max-w-[312px]">
//               <Link to="/" className="cursor-pointer">
//                 {" "}
//                 <img
//                   src="/assets/header/grosary.png"
//                   alt=""
//                   className="w-[145.075px] h-[44px]"
//                 />
//               </Link>

//               <p className="mt-[18px]">
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry. Lorem Ipsum has been the industry's standard dummy
//                 text ever since the 1500s.
//               </p>
//             </div>
//             <div className="flex mt-[23px] gap-[10px]">
//               <a
//                 href="https://www.facebook.com"
//                 target="_blank"
//                 className="w-[34px] h-[34px] rounded-[50%] border border-[#3A3A3A] flex justify-center items-center hover:bg-black hover:text-white"
//               >
//                 <FaFacebookF />
//               </a>
//               <a
//                 href="https://www.instagram.com"
//                 target="_blank"
//                 className="w-[34px] h-[34px] rounded-[50%] border border-[#3A3A3A] flex justify-center items-center hover:bg-black hover:text-white"
//               >
//                 <FaInstagram />
//               </a>
//               <a
//                 href="https://www.twitter.com"
//                 target="_blank"
//                 className="w-[34px] h-[34px] rounded-[50%] border border-[#3A3A3A] flex justify-center items-center hover:bg-black hover:text-white"
//               >
//                 <FaTwitter />
//               </a>
//               <a
//                 href="https://www.linkedin.com"
//                 target="_blank"
//                 className="w-[34px] h-[34px] rounded-[50%] border border-[#3A3A3A] flex justify-center items-center hover:bg-black hover:text-white"
//               >
//                 <FaLinkedin />
//               </a>
//             </div>
//           </div>

//           <div className="flex ml-[70px] gap-[55px]">
//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Company</h3>
//               <Link to="/about" className="mb-[7px]">
//                 About Us
//               </Link>
//               <Link to="/contact" className="mb-[7px]">
//                 Contact Us
//               </Link>
//               <Link to="/blog" className="mb-[7px]">
//                 Blog
//               </Link>
//               <a href="" className="mb-[7px]">
//                 Faq
//               </a>
//               <a href="" className="mb-[7px]">
//                 Privacy Policy
//               </a>
//             </div>

//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">My Account</h3>
//               <a href="" className="mb-[7px]">
//                 Login
//               </a>
//               <a href="" className="mb-[7px]">
//                 My Account
//               </a>
//               <a href="" className="mb-[7px]">
//                 Orders
//               </a>
//               <a href="" className="mb-[7px]">
//                 Checkout
//               </a>
//               <a href="" className="mb-[7px]">
//                 WishList
//               </a>
//             </div>

//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Information</h3>
//               <a href="" className="mb-[7px]">
//                 Shipping Policy
//               </a>
//               <a href="" className="mb-[7px]">
//                 Return Policy
//               </a>
//               <a href="" className="mb-[7px]">
//                 Terms & Condition
//               </a>
//               <a href="" className="mb-[7px]">
//                 Payment Methods
//               </a>
//               <a href="" className="mb-[7px]">
//                 Order Tracking
//               </a>
//             </div>

//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Newsletter</h3>
//               <p className="max-w-[294px]">
//                 Subscribe to our weekly Newsletter and receive updates via
//                 email.
//               </p>

//               <div className="relative w-[403px] h-[56px] mt-[15px] bg-white rounded-[30px]">
//                 <input
//                   type="email"
//                   placeholder="Enter Your Email here..."
//                   className="border-none pl-[17px] py-[16px] items-center focus:outline-none"
//                 />

//                 <button
//                   type="submit"
//                   className="absolute right-0 w-[111px] h-[54px]
//                   bg-[#33B44A] font-poppins font-semibold text-white
//                    rounded-[30px]
//                    focus:outline-none cursor-pointer"
//                 >
//                   Subscribe
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="flex mt-[46px] max-w-[1320px] mx-auto justify-between items-center">
//           <span>
//             All Rights Reserved @ Company 2023. Design & Develop By{" "}
//             <span className="text-[#33B44A] text-[15px]">Vicasoft LLP.</span>{" "}
//           </span>
//           <div className="flex items-center space-x-2">
//             <span className="mr-[4px]">We Accept</span>
//             <img src="/assets/footer/payment.png" alt="" className="max-w-[370px] h-[42px] rounded-[10px]"/>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Footer;





// import React from "react";
// import {
//   FaFacebookF,
//   FaInstagram,
//   FaTwitter,
//   FaLinkedin,
// } from "react-icons/fa6";
// import { Link } from "react-router-dom";

// const Footer = () => {
//   return (
//     <footer className="mt-[85px] pt-[45px] pb-[20px] bg-[#33B44A]/20">
//       {/* ================= TOP FOOTER ================= */}
//       <div className="max-w-[1320px] mx-auto px-4 lg:px-0">
//         <div className="flex flex-col lg:flex-row">
//           {/* LEFT SECTION */}
//           <div className="flex flex-col">
//             <div className="flex flex-col max-w-[312px]">
//               <Link to="/">
//                 <img
//                   src="/assets/header/grosary.png"
//                   alt="logo"
//                   className="w-[145.075px] h-[44px]"
//                 />
//               </Link>

//               <p className="mt-[18px] text-sm lg:text-base">
//                 Lorem Ipsum is simply dummy text of the printing and typesetting
//                 industry. Lorem Ipsum has been the industry's standard dummy
//                 text ever since the 1500s.
//               </p>
//             </div>

//             <div className="flex mt-[23px] gap-[10px]">
//               {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedin].map(
//                 (Icon, i) => (
//                   <a
//                     key={i}
//                     href="#"
//                     className="w-[34px] h-[34px] rounded-full border border-[#3A3A3A]
//                     flex items-center justify-center hover:bg-black hover:text-white"
//                   >
//                     <Icon />
//                   </a>
//                 )
//               )}
//             </div>
//           </div>

//           {/* RIGHT SECTION */}
//           <div
//             className="
//               flex flex-col gap-[40px] mt-[40px]
//               md:grid md:grid-cols-2
//               lg:flex lg:flex-row lg:gap-[55px] lg:ml-[70px] lg:mt-0
//             "
//           >
//             {/* Company */}
//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Company</h3>
//               <Link to="/about" className="mb-[7px]">About Us</Link>
//               <Link to="/contact" className="mb-[7px]">Contact Us</Link>
//               <Link to="/blog" className="mb-[7px]">Blog</Link>
//               <span className="mb-[7px]">Faq</span>
//               <span className="mb-[7px]">Privacy Policy</span>
//             </div>

//             {/* My Account */}
//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">My Account</h3>
//               <span className="mb-[7px]">Login</span>
//               <span className="mb-[7px]">My Account</span>
//               <span className="mb-[7px]">Orders</span>
//               <span className="mb-[7px]">Checkout</span>
//               <span className="mb-[7px]">WishList</span>
//             </div>

//             {/* Information */}
//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Information</h3>
//               <span className="mb-[7px]">Shipping Policy</span>
//               <span className="mb-[7px]">Return Policy</span>
//               <span className="mb-[7px]">Terms & Condition</span>
//               <span className="mb-[7px]">Payment Methods</span>
//               <span className="mb-[7px]">Order Tracking</span>
//             </div>

//             {/* Newsletter */}
//             <div className="flex flex-col">
//               <h3 className="font-poppins font-bold mb-[20px]">Newsletter</h3>
//               <p className="max-w-[294px] text-sm lg:text-base">
//                 Subscribe to our weekly Newsletter and receive updates via
//                 email.
//               </p>

//               <div
//                 className="
//                   relative mt-[15px] bg-white rounded-[30px]
//                   w-full max-w-[403px]
//                   lg:w-[403px] lg:h-[56px]
//                 "
//               >
//                 <input
//                   type="email"
//                   placeholder="Enter Your Email here..."
//                   className="w-full h-[56px] pl-[17px] pr-[120px] rounded-[30px] outline-none"
//                 />

//                 <button
//                   className="
//                     absolute right-1 top-1/2 -translate-y-1/2
//                     w-[111px] h-[46px] lg:h-[54px]
//                     bg-[#33B44A] text-white font-semibold rounded-[30px]
//                   "
//                 >
//                   Subscribe
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ================= BOTTOM FOOTER ================= */}
//         <div className="flex flex-col md:flex-row mt-[46px] justify-between items-center gap-4">
//           <span className="text-center md:text-left text-sm lg:text-base">
//             All Rights Reserved @ Company 2023. Design & Develop By{" "}
//             <span className="text-[#33B44A]">Vicasoft LLP.</span>
//           </span>

//           <div className="flex items-center gap-2">
//             <span>We Accept</span>
//             <img
//               src="/assets/footer/payment.png"
//               alt="payment"
//               className="max-w-[370px] h-[42px] rounded-[10px]"
//             />
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;




import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
} from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-[85px] pt-[45px] pb-[20px] bg-[#33B44A]/10">
      <div className="max-w-[1320px] mx-auto px-6">
        
        {/* Main Footer Container - One row on Desktop (lg), Stacked on Mobile */}
        <div className="flex flex-col lg:flex-row lg:flex-nowrap lg:justify-between gap-10 lg:gap-4">
          
          {/* 1. Logo and Social Section */}
          <div className="flex flex-col w-full lg:w-[280px] shrink-0">
            <Link to="/" className="cursor-pointer">
              <img
                src="/assets/header/grosary.png"
                alt="Logo"
                className="w-[145px] h-auto"
              />
            </Link>
            <p className="mt-[18px] text-[#3A3A3A] text-sm leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s.
            </p>
            <div className="flex mt-[23px] gap-[10px]">
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-[34px] h-[34px] rounded-full border border-[#3A3A3A] flex justify-center items-center hover:bg-[#33B44A] hover:border-[#33B44A] hover:text-white transition-all"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Company Column */}
          <div className="flex flex-col min-w-[120px]">
            <h3 className="font-poppins font-bold mb-5 text-[#3A3A3A]">Company</h3>
            <div className="flex flex-col gap-2 text-sm text-[#3A3A3A]">
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/faq">Faq</Link>
              <Link to="/blog">Privacy Policy</Link>
            </div>
          </div>

          {/* 3. My Account Column */}
          <div className="flex flex-col min-w-[120px]">
            <h3 className="font-poppins font-bold mb-5 text-[#3A3A3A]">My Account</h3>
            <div className="flex flex-col gap-2 text-sm text-[#3A3A3A]">
              <Link to="/login">Login</Link>
              <Link to="/myaccount">My Account</Link>
              <Link to="/orders">Orders</Link>
              <Link to="/cehckout">Checkout</Link>
              <Link to="/wishlist">WishList</Link>
            </div>
          </div>

          {/* 4. Information Column */}
          <div className="flex flex-col min-w-[120px]">
            <h3 className="font-poppins font-bold mb-5 text-[#3A3A3A]">Information</h3>
            <div className="flex flex-col gap-2 text-sm text-[#3A3A3A]">
              <a href="#">Shipping Policy</a>
              <a href="#">Return Policy</a>
              <a href="#">Terms & Condition</a>
              <a href="#">Payment Methods</a>
              <a href="#">Order Tracking</a>
            </div>
          </div>

          {/* 5. Newsletter Section */}
          <div className="flex flex-col w-full lg:w-[403px] shrink-0">
            <h3 className="font-poppins font-bold mb-[20px] text-[#3A3A3A]">Newsletter</h3>
            <p className="max-w-[294px] mb-[15px] text-[#3A3A3A] text-sm">
              Subscribe to our weekly Newsletter and receive updates via email.
            </p>

            <div className="relative w-full h-[56px] bg-white rounded-[30px] border border-[#3A3A3A1A] lg:border-none shadow-sm">
              <input
                type="email"
                placeholder="Enter Your Email..."
                className="w-full h-full bg-transparent border-none pl-[17px] pr-[120px] rounded-[30px] focus:outline-none text-[14px]"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 w-[111px] h-full bg-[#33B44A] font-poppins font-semibold text-white rounded-[30px] cursor-pointer hover:bg-black transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-[#3A3A3A]/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-center md:text-left text-[#3A3A3A]">
            All Rights Reserved @ Company 2023. Develop By{" "}
            <span className="text-[#33B44A] font-semibold">Vicasoft LLP.</span>
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="text-sm font-medium">We Accept</span>
            <img
              src="/assets/footer/payment.png"
              alt="Payments"
              className="max-w-full h-8 md:h-10 object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
