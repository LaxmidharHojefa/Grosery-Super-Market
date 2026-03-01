// import React from "react";

// const DiscountItems = () => {
//   return (
//     <>
//       <div className="my-[80px] max-w-[1320px] mx-auto grid grid-cols-2 gap-x-[24px]">
//         <div className="max-w-[648px] h-[300px] px-[32px] rounded-[20px] bg-[rgba(231, 234, 243, 1)] border relative bg-[#E7EAF3]">
//           <img
//             src="/assets/discount/leaves.png"
//             className="mt-[17px]"
//           />
//           <span className="font-[Pacifico] font-normal text-[30px] text-[#F34A1A]">
//             Flat 30% OFF
//           </span>
//           <img
//             src="/assets/discount/leaves.png"
//             className="w-[20px] h-[23.45px] rotate-[49.81deg] mt-[3px] absolute top-[24px] left-[262px]"
//           />
//           <p className="font-[jost] text-[36px] leading-[46px]">
//             Hurry Up <br />
//             This Weekend
//           </p>
//           <button className="w-[126px] h-[44px] mt-[14px] rounded-[5px] font-semibold bg-[#EF3F23] text-white cursor-pointer">
//             Buy Now
//           </button>

//           <img
//             src="/assets/discount/leaves.png"
//             className="w-[20px] h-[23.45px] rotate-[49.81deg] mt-[3px]"
//           />

//           <img
//             src="/assets/discount/leaves.png"
//             className="mt-[3px] absolute top-[240px] left-[320px]"
//           />

//           <img
//             src="/assets/discount/vegetables.png"
//             alt=""
//             className="absolute bottom-0 right-0 rounded-[20px]"
//           />
//         </div>

//         <div className="relative max-w-[648px] h-[300px] px-[32px] rounded-[20px] bg-[#F8F5EA] border bg-[#E7EAF3]">
//           <div
//             className="absolute inset-0 bg-[url('/assets/discount/wave.png')] bg-cover bg-no-repeat opacity-40"
//             aria-hidden="true"
//           ></div>

//           <div className="relative z-10">
//             <span className="font-[Nerko One] block mt-[30px] font-normal text-[30px] text-[#F34A1A]">
//               Flat 30% OFF
//             </span>

//             <p className="font-[jost] font-bold text-[46px] leading-[60px] leading-[46px] pt-[3px]">
//               Hurry Up <br />
//               This Weekend
//             </p>
//             <button className="w-[126px] h-[44px] mt-[14px] rounded-[5px] font-semibold bg-[#EF3F23] text-white cursor-pointer">
//               Buy Now
//             </button>
//           </div>

//           <img
//             src="/assets/discount/milk-bottle2.png"
//             alt=""
//             className="w-[252.6px] height-[260px] absolute right-0 bottom-0 mr-[60px] z-20"
//           />

//           <img
//             src="/assets/discount/milk-bottle1.png"
//             alt=""
//             className="w-[142.3px] height-[280px] absolute right-0 bottom-0 mr-[30px] z-20"
//           />
//         </div>
//       </div>
//     </>
//   );
// };

// export default DiscountItems;

import React from "react";

const DiscountItems = () => {
  return (
    <section className="my-[80px]">
      <div
        className="
          max-w-[1320px] mx-auto px-4
          grid grid-cols-1 gap-[24px]
          lg:grid-cols-2
        "
      >
        {/* ================= LEFT CARD ================= */}
        <div
          className="
            relative rounded-[20px] bg-[#E7EAF3] border
            px-[20px] py-[24px]
            lg:px-[32px] lg:h-[300px]
          "
        >
          <img
            src="/assets/discount/leaves.png"
            className="mt-[17px]"
            alt=""
          />

          <span className="font-[Pacifico] text-[24px] lg:text-[30px] text-[#F34A1A]">
            Flat 30% OFF
          </span>

          <p className="font-[jost] text-[28px] lg:text-[36px] leading-[38px] lg:leading-[46px] mt-2">
            Hurry Up <br />
            This Weekend
          </p>

          <button className="w-[126px] h-[44px] mt-[14px] rounded-[5px] font-semibold bg-[#EF3F23] text-white">
            Buy Now
          </button>

          {/* Decorative leaves – desktop only */}
          <img
            src="/assets/discount/leaves.png"
            className="hidden lg:block absolute top-[24px] left-[262px] rotate-[49.81deg]"
            alt=""
          />

          <img
            src="/assets/discount/leaves.png"
            className="hidden lg:block absolute top-[240px] left-[320px]"
            alt=""
          />

          {/* Vegetable image */}
          <img
            src="/assets/discount/vegetables.png"
            alt=""
            className="absolute bottom-0 right-0 rounded-[20px] max-w-[180px] lg:max-w-none"
          />
        </div>

        {/* ================= RIGHT CARD ================= */}
        <div
          className="
            relative rounded-[20px] border bg-[#F8F5EA]
            px-[20px] py-[24px]
            lg:px-[32px] lg:h-[300px]
          "
        >
          {/* Background wave */}
          <div
            className="absolute inset-0 bg-[url('/assets/discount/wave.png')] bg-cover bg-no-repeat opacity-40"
            aria-hidden="true"
          />

          <div className="relative z-10">
            <span className="font-[nerko-one] text-[24px] lg:text-[30px] text-[#F34A1A] block mt-[10px] lg:mt-[30px]">
              Flat 30% OFF
            </span>

            <p className="font-[jost] font-bold text-[32px] lg:text-[46px] leading-[40px] lg:leading-[60px]">
              Hurry Up <br />
              This Weekend
            </p>

            <button className="w-[126px] h-[44px] mt-[14px] rounded-[5px] font-semibold bg-[#EF3F23] text-white">
              Buy Now
            </button>
          </div>

          {/* Bottles */}
          <img
            src="/assets/discount/milk-bottle2.png"
            alt=""
            className="absolute right-0 bottom-0 z-20 max-w-[180px] lg:max-w-[252px] lg:mr-[60px]"
          />

          <img
            src="/assets/discount/milk-bottle1.png"
            alt=""
            className="absolute right-0 bottom-0 z-20 max-w-[120px] lg:max-w-[142px] lg:mr-[30px]"
          />
        </div>
      </div>
    </section>
  );
};

export default DiscountItems;

