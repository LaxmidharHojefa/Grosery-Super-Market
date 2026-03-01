import React from "react";
import { useNavigate } from "react-router-dom";
import BlogDetails from "../pages/BlogDetails";
import { Link } from "react-router-dom";

const Blogcard = ({ image, date, writer, heading }) => {
  const navigate = useNavigate();

  return (
    <>
      <div className="max-w-[424px] min-h-[475px]">
        <img src={image} className="w-full h-[250px] rounded-[20px]" />

        <p className="font-poppins font-semibold text-[20px] mt-[25px]">
          {heading}
        </p>
        <p className="mt-[4px]">
          By{" "}
          <span className="font-poppins text-[#33B44A] text-[16px]">
            {writer}
          </span>{" "}
          /{" "}
          <span className="font-poppins text-[#33B44A] text-[16px]">
            {date}
          </span>
        </p>
        <p className="mt-[15px]">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s,
        </p>

        <Link to="/blog-details" element={<BlogDetails />}>
          <button className="mt-[14px] w-[112px] h-[44px] text-white bg-[#EF3F23] rounded-[6px] cursor-pointer">
            Read More
          </button>
        </Link>
      </div>
    </>
  );
};

export default Blogcard;

