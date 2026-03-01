import React from "react";
import { Link } from "react-router-dom";
import { FaUser, FaRegComments } from "react-icons/fa";
import { LuAlarmClock } from "react-icons/lu";
import { FaFacebookF, FaTwitter, FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";

const BlogDetails = () => {
  return (
    <>
      <div className="bg-[#F6F6F699] py-[30px] mx-auto px-[30px] lg:px-[298px]">
        <Link to="/" className="text-[#33B44A] font-semibold text-[16px] ">
          Home
        </Link>{" "}
        <span className="font-poppins font-semibold text-[18px]"> | Blog</span>
      </div>

      <div className="mt-[52px] lg:mb-[107px] max-w-[1096px] mx-auto">
        <div className="border-b border-[#3A3A3A80] pb-[18px]">
          <img
            src="/assets/blogs/blog3.jpg"
            alt=""
            className="w-full h-[381px] rounded-[20px] px-[10px]"
          />
          <p className="font-poppins font-bold text-[32px] pt-[30px] px-[10px]">
            Consectetur adipisicing
          </p>
          <div className="flex items-center mt-[10px] px-[10px]">
            <FaUser />{" "}
            <span className="font-poppins text-[#33B44A] text-[16px] ml-[7px]">
              Admin
            </span>{" "}
            <LuAlarmClock className="ml-[10px]" />{" "}
            <span className="font-poppins text-[#33B44A] text-[16px] ml-[7px]">
              28-03-2023
            </span>{" "}
            <FaRegComments className="ml-[10px]" />{" "}
            <span className="font-poppins text-[#33B44A] text-[16px] ml-[7px]">
              (2) Comments
            </span>
          </div>

          <p className="mt-[32px] text-justify px-[12px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s,Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s,Lorem Ipsum is
            simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s,Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since the 1500s,Lorem Ipsum is simply dummy text of
            the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s,Lorem Ipsum is
            simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s,Lorem Ipsum is simply dummy text of the printing and
            typesetting industry.
          </p>

          <div className="mt-[30px]">
            <img
              src="/assets/blogs/blog3.jpg"
              alt=""
              className="max-w-[538px] h-[344px] rounded-[15px] lg:float-left lg:mr-[24px] px-[10px]"
            />
            <p className="text-justify px-[10px] mt-[10px] lg:mt-0">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s,Lorem Ipsum is simply dummy text of the
              printing and typesetting industry. Lorem Ipsum has been the
              industry's standard dummy text ever since the 1500s,Lorem Ipsum is
              simply dummy text of the printing and typesetting industry. Lorem
              Ipsum has been the industry's standard dummy text ever since the
              1500s,Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's standard
              dummy text ever since the 1500s,Lorem Ipsum is simply dummy text
              of the printing and typesetting industry. Lorem Ipsum has been the
              industry's standard dummy text ever since the 1500s. Lorem Ipsum
              has been the industry's standard dummy text ever since the 1500s.{" "}
            </p>
          </div>

          <p className="text-justify clear-left pt-[25px] lg:pt-[30px] px-[10px]">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s,Lorem Ipsum is simply dummy text of the
            printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s,Lorem Ipsum is
            simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s,Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has been the industry's standard
            dummy text ever since the 1500s,Lorem Ipsum is simply dummy text of
            the printing and typesetting industry. Lorem Ipsum has been the
            industry's standard dummy text ever since the 1500s,Lorem Ipsum is
            simply dummy text of the printing and typesetting industry. Lorem
            Ipsum has been the industry's standard dummy text ever since the
            1500s,Lorem Ipsum is simply dummy text of the printing and
            typesetting industry.
          </p>

          <div className="flex items-center justify-end mt-[42px] pr-[10px]">
            <span className="font-poppins text-[14px]">Share : </span>
            <a href="https://www.facebook.com" target="_blank">
              <FaFacebookF className="size-[20px] ml-[9px]" />
            </a>
            <a href="https://www.instagram.com" target="_blank">
              <FaInstagram className="size-[16px] ml-[12px]" />
            </a>

            <a href="https://www.twitter.com" target="_blank">
              <FaTwitter className="size-[16px] ml-[12px]" />
            </a>
            <a href="https://www.linkedin.com" target="_blank">
              <FaLinkedin className="size-[18px] ml-[12px]" />
            </a>
          </div>
        </div>

        <div className="mt-[50px] lg:mt-[66px] px-[10px]">
          <h3 className="font-poppins font-bold text-[36px]">
            Leave A Comment
          </h3>
          <p className="font-poppins text-[14px] mt-[2px]">
            Your email address will not be published. Required fields are marked
            *
          </p>

          <div className="flex gap-[26px] mt-[40px]">
            <input
              type="text"
              placeholder="Name"
              className="w-full max-w-[535px] h-[46px] rounded-[10px] border border-[#3A3A3A] pl-[22px] focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full max-w-[535px] h-[46px] rounded-[10px] border border-[#3A3A3A] pl-[22px] focus:outline-none"
            />
          </div>

          <textarea
            name=""
            id=""
            placeholder="Your Comment.."
            className="w-full h-[135px] rounded-[10px] mt-[29px] pt-[5px] pl-[10px] border border-[#3A3A3A] resize focus:outline-none"
          />

          <button
            type="button"
            className="font-poppins font-medium text-[15px] text-white bg-[#33B44A] rounded-[12px] w-[153px] h-[36px] mt-[24px]"
          >
            Post Comment
          </button>
        </div>
      </div>

    </>
  );
};

export default BlogDetails;

