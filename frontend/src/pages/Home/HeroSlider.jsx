// import { useState } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const HeroSlider = () => {
//   const slides = [
//     "/assets/hero-slider/slide1.png",
//     "/assets/hero-slider/slide2.png",
//     "/assets/hero-slider/slide3.png",
//   ];

//   const [current, setCurrent] = useState(0);

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
//   };

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
//   };

//   return (
//     <>
//       <div className="" style={{ backgroundColor: "rgba(246, 246, 246, 0.6)" }}>
//         <div className="relative max-w-[1320px] mx-auto py-[50px] lg:py-[85px]">
//           <img src={slides[current]} alt="slider" />
//           <button
//             onClick={prevSlide}
//             className="absolute left-7 top-1/2 -translate-y-1/2 text-white cursor-pointer"
//           >
//             <FaChevronLeft className="size-3 md:size-6 " />
//           </button>

//           <button
//             onClick={nextSlide}
//             className="absolute right-7 top-1/2 -translate-y-1/2 text-white cursor-pointer"
//           >
//             <FaChevronRight className="size-3 md:size-6 " />
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default HeroSlider;


import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const HeroSlider = () => {
  const slides = [
    "/assets/hero-slider/slide1.png",
    "/assets/hero-slider/slide2.png",
    "/assets/hero-slider/slide3.png",
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section style={{ backgroundColor: "rgba(246, 246, 246, 0.6)" }}>
      <div className="relative max-w-[1320px] mx-auto px-4 py-[50px] lg:py-[85px]">
        {/* IMAGE WRAPPER (controls aspect ratio) */}
        <div className="relative w-full  lg:aspect-[1320/500]">
          <img
            src={slides[current]}
            alt="slider"
            className="w-full h-full object-cover rounded-lg"
          />

          {/* LEFT ARROW */}
          <button
            onClick={prevSlide}
            className="absolute left-2 md:left-7 top-1/2 -translate-y-1/2 text-white"
          >
            <FaChevronLeft className="size-4 md:size-6" />
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={nextSlide}
            className="absolute right-2 md:right-7 top-1/2 -translate-y-1/2 text-white"
          >
            <FaChevronRight className="size-4 md:size-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;

