import React from "react";
import { Link} from "react-router-dom";
import NewsBlog from "./Home/NewsBlog";

const About = () => {
  return (
    <>
      <div className="bg-[#F6F6F699] py-[30px] mx-auto px-[30px] lg:px-[298px]">
        <Link to="/" className="text-[#33B44A] font-semibold text-[16px] ">
          Home
        </Link>{" "}
        <span className="font-poppins font-semibold text-[18px]">
          {" "}
          | About Us
        </span>
      </div>

      <div className="mt-[50px] lg:mt-[68px]">
        <div className="flex flex-col items-center ">
          <h3 className="font-poppins font-bold text-[30px] px-[10px]">
            About Grosary Super Market
          </h3>
          <p className="max-w-[876px] px-[10px] mt-[15px] text-justify [text-align-last:center]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>

          <img
            src="..//assets/about/venti-views.jpg"
            alt=""
            className="max-w-[403.97px] h-[280px] mt-[30px] mx-[10px] shadow-[0px_0px_4px_0px_#3A3A3A] rounded-[20px]"
          />
        </div>

        <div className="mt-[53px] max-w-[1096px] mx-auto">
          <p className="mb-[30px] px-[10px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>
          <p className="mb-[30px] px-[10px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>
          <p className="mb-[30px] px-[10px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>
          <p className="px-[10px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. Lorem Ipsum has been
            the industry's standard dummy text ever since the 1500s, when an
            unknown printer took a galley of type and scrambled it to make a
            type specimen book.
          </p>
        </div>
      </div>

      <div className="relative mt-[70px] lg:mt-[111px] h-[500px] lg:h-[679.53px]">
        <img
          src="..//assets/about/bg.png"
          alt=""
          className="absolute inset-0  opacity-30 h-full object-cover"
        />
        <div className="relative z-10 flex justify-center pt-[110px] lg:pt-[145px]">
          <h3 className="font-poppins font-bold text-[36px]">
            Our Achievement
          </h3>
        </div>

        <div className="flex justify-around mt-[50px] lg:mt-[79px]">
          <div className="flex flex-col justify-center items-center">
            <img
              src="..//assets/about/home.svg"
              alt=""
              className="size-[60px] lg:size-[100px]"
            />
            <span className="font-poppins font-bold text-[28px] lg:text-[36px]">10 +</span>
            <span className="font-poppins font-semibold text-[20px]">
              Stores
            </span>
          </div>
          <div className="flex flex-col justify-center items-center">
            <img
              src="..//assets/about/person.svg"
              alt=""
              className="size-[60px] lg:size-[100px]"
            />
            <span className="font-poppins font-bold text-[28px] lg:text-[36px]">20 K</span>
            <span className="font-poppins font-semibold text-[20px]">
              Delivery
            </span>
          </div>
          <div className="flex flex-col justify-center items-center">
            <img
              src="..//assets/about/products.svg"
              alt=""
              className="size-[60px] lg:size-[100px]"
            />
            <span className="font-poppins font-bold text-[28px] lg:text-[36px]">10 K</span>
            <span className="font-poppins font-semibold text-[20px]">
              Products
            </span>
          </div>
          <div className="flex flex-col justify-center items-center">
            <img
              src="..//assets/about/brands.svg"
              alt=""
              className="size-[60px] lg:size-[100px]"
            />
            <span className="font-poppins font-bold text-[28px] lg:text-[36px]">1000 +</span>
            <span className="font-poppins font-semibold text-[20px]">
              Brands
            </span>
          </div>
        </div>
      </div>

      <NewsBlog />

    </>
  );
};

export default About;

