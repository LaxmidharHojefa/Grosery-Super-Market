import React from "react";
import Blogcard from "../../components/BlogCard";
import {Link } from "react-router-dom";

const NewsBlog = () => {
  return (
    <>
      <div className="mt-[76px] max-w-[1322px] mx-auto">
        <div className="flex justify-between">
          <h3 className="font-jost font-bold text-[36px]">
            Our Latest News & Blog
          </h3>
          <Link to="/blog" className="flex items-center justify-center font-jost font-semibold text-[18px] bg-[#EF3F23] text-white rounded-[5px] w-[112px] h-[44px] text-center cursor-pointer px-[10px]">
            See All
          </Link>
        </div>

        <div className="mt-[50px] grid grid-cols-3 gap-[24px]">
          <Blogcard
            image="/assets/blogs/blog1.jpg"
            heading="Consectetur adipisicing"
            writer="Admin"
            date="28-03-2023"
          />
          <Blogcard
            image="/assets/blogs/blog2.png"
            heading="Consectetur adipisicing"
            writer="Admin"
            date="28-03-2023"
          />
          <Blogcard
            image="/assets/blogs/blog3.jpg"
            heading="Consectetur adipisicing"
            writer="Admin"
            date="28-03-2023"
          />
        </div>
      </div>
    </>
  );
};

export default NewsBlog;

