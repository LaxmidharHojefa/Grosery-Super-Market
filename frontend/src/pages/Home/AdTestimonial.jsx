// import React from "react";
// import { FaStar } from "react-icons/fa";

// const AdTestimonial = () => {
//   const rating = 3.5;

//   return (
//     <>

//       <div className="relative mt-[277px] w-full h-[782px]">  
//         <div className="absolute top-[-197px] flex justify-center gap-[25px] w-full z-3">
//           <img
//             src="/assets/ad-testimonial/banner1.jpg"
//             alt=""
//             className="max-w-[572px] h-[300px] rounded-[20px]"
//           />
//           <img
//             src="/assets/ad-testimonial/banner2.png"
//             alt=""
//             className="max-w-[424px] h-[300px]"
//           />
//         </div>

//         <img
//           src="/assets/ad-testimonial/bg-testimonial.png"
//           alt="Background"
//           className="absolute inset-0 opacity-30 h-[782px] w-full"
//         />

//         <div className="absolute inset-0 z-10 flex flex-col items-center justify-center">
//           <h3 className="text-[36px] font-poppins font-bold mb-[58px] ">
//             What Our Client Say
//           </h3>
//           <div className="flex items-center">
//             <img
//               src="/assets/ad-testimonial/testimonial1.jpg"
//               alt=""
//               className="size-[80px] rounded-[50%] shadow-[inset_0px_0px_8px_0px_#000000] z-[10] ml-[-20px]"
//             />
//             <img
//               src="/assets/ad-testimonial/testimonial2.jpg"
//               alt=""
//               className="size-[80px] rounded-[50%] shadow-[inset_0px_0px_8px_0px_#000000] z-[20] ml-[-20px]"
//             />
//             <img
//               src="/assets/ad-testimonial/testimonial3.jpg"
//               alt=""
//               className="size-[100px] rounded-[50%] shadow-[inset_0px_0px_8px_0px_#000000] z-[30] ml-[-20px]"
//             />
//             <img
//               src="/assets/ad-testimonial/testimonial4.jpg"
//               alt=""
//               className="size-[80px] rounded-[50%] shadow-[inset_0px_0px_8px_0px_#000000] z-[20] ml-[-20px]"
//             />
//             <img
//               src="/assets/ad-testimonial/testimonial5.jpg"
//               alt=""
//               className="size-[80px] rounded-[50%] shadow-[inset_0px_0px_8px_0px_#000000] z-[10] ml-[-20px]"
//             />
//           </div>
//           <span className="text-center max-w-[872px] mt-[60px] mb-[34px]">
//             “Lorem Ipsum is simply dummy text of the printing and typesetting
//             industry. Lorem Ipsum has been the industry's standard dummy text
//             ever since the 1500s, when an unknown printer took a galley of type
//             and scrambled it to make a type specimen book.”
//           </span>
//           <span className="font-semibold font-poppins text-[20px] text-[#3A3A3A] mb-[11px]">
//             Mahesh Patel
//           </span>
//           <div className="flex gap-1">
//             {[...Array(5)].map((_, i) => {
//               const starValue = i + 1;

//               return (
//                 <div key={i} className="relative w-[12px] h-[12px]">
//                   <FaStar className="absolute text-white size-[12px]" />

//                   {rating >= starValue && (
//                     <FaStar className="absolute text-[#33B44A] size-[12px]" />
//                   )}

//                   {rating >= starValue - 0.5 && rating < starValue && (
//                     <div className="absolute overflow-hidden w-1/2 h-full">
//                       <FaStar className="text-[#33B44A] size-[12px]" />
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default AdTestimonial;




import React from "react";
import { FaStar } from "react-icons/fa";

const AdTestimonial = () => {
  const rating = 3.5;

  return (
    <section className="relative mt-[80px] mg:mt-[120px] lg:mt-[277px] w-full">
      <div
        className="
          relative flex flex-col items-center gap-6
          lg:absolute lg:top-[-197px] lg:flex-row lg:justify-center lg:gap-[25px]
          w-full z-10
        "
      >
        <img
          src="/assets/ad-testimonial/banner1.jpg"
          alt=""
          className="w-full max-w-[572px] h-[220px] lg:h-[300px] rounded-[20px]"
        />
        <img
          src="/assets/ad-testimonial/banner2.png"
          alt=""
          className="w-full max-w-[424px] h-[220px] lg:h-[300px]"
        />
      </div>

      <div className="relative w-full lg:h-[782px] mt-[60px] lg:mt-0">
        <img
          src="/assets/ad-testimonial/bg-testimonial.png"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="relative z-10 flex flex-col items-center justify-center px-4 py-[80px] lg:py-0 h-full">
          <h3 className="text-[28px] lg:text-[36px] font-poppins font-bold mb-[40px] lg:mb-[58px] text-center">
            What Our Client Say
          </h3>

          <div className="flex items-center justify-center">
            {[
              "testimonial1.jpg",
              "testimonial2.jpg",
              "testimonial3.jpg",
              "testimonial4.jpg",
              "testimonial5.jpg",
            ].map((img, i) => (
              <img
                key={i}
                src={`/assets/ad-testimonial/${img}`}
                alt=""
                className={`
                  rounded-full shadow-[inset_0px_0px_8px_0px_#000000]
                  ${i === 2 ? "w-[80px] h-[80px] lg:w-[100px] lg:h-[100px] z-[30]" : "w-[60px] h-[60px] lg:w-[80px] lg:h-[80px]"}
                  ml-[-16px] lg:ml-[-20px]
                `}
              />
            ))}
          </div>

          <p className="text-center max-w-[872px] mt-[40px] lg:mt-[60px] mb-[30px] text-sm lg:text-base">
            “Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.”
          </p>
          <span className="font-semibold font-poppins text-[18px] lg:text-[20px] text-[#3A3A3A] mb-[11px]">
            Mahesh Patel
          </span>

          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => {
              const starValue = i + 1;
              return (
                <div key={i} className="relative w-[12px] h-[12px]">
                  <FaStar className="absolute text-white size-[12px]" />
                  {rating >= starValue && (
                    <FaStar className="absolute text-[#33B44A] size-[12px]" />
                  )}
                  {rating >= starValue - 0.5 && rating < starValue && (
                    <div className="absolute overflow-hidden w-1/2 h-full">
                      <FaStar className="text-[#33B44A] size-[12px]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdTestimonial;

