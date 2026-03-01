import React from "react";
import { Link } from "react-router-dom";
import Blogcard from "../components/BlogCard";

const Blog = () => {
  return (
    <>
      <div className="bg-[#F6F6F699] py-[30px] mx-auto px-[30px] lg:px-[298px]">
        <Link to="/" className="text-[#33B44A] font-semibold text-[16px] ">
          Home
        </Link>{" "}
        <span className="font-poppins font-semibold text-[18px]"> | Blog</span>
      </div>

      <div className="mt-[56px] mb-[90px] max-w-[1322px] mx-auto px-[10px]">
        <div className="grid grid-cols-3 gap-[24px]">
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

export default Blog;

