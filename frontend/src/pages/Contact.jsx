import React from "react";

const Contact = () => {
  return (
    <section className="max-w-[1320px] mx-auto my-[65px]">
      <div className="flex gap-[40px]">

        <div className="bg-[#F7F7F7] rounded-[10px] p-[22px] max-w-[391px]">
          <h3 className="text-[22px] font-bold text-[#3A3A3A]">
            Store Information
          </h3>

          <p className="mt-[12px] text-[14px] font-poppins text-[#3A3A3A] leading-[26px]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. consequuntur
          </p>

          <div className="mt-[24px] space-y-[18px] text-[14px] text-[#3A3A3A]">
            <div className="flex gap-[20px]">
              <span className="font-poppins font-bold text-[16px]">Address</span>
              <span className="text-[#6F6F6F]">
                795 South Park Avenue, Door 6 Wonderland, CA 94107, Australia
              </span>
            </div>

            <div className="flex gap-[37px]">
              <span className="font-poppins font-bold text-[16px]">Phone</span>
              <span className="text-[#6F6F6F]">
                +91 - 875 369 2088 <br /> +91 - 353 363 1145
              </span>
            </div>

            <div className="flex gap-[37px]">
              <span className="font-poppins font-bold text-[16px]">Email</span>
              <span className="text-[#6F6F6F]">
                support@supermarket.com <br />
                info@supermarket.com
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-[12px]">
          <form className="space-y-[20px]">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
              <input
                type="text"
                placeholder="First Name"
                className="w-full h-[46px] bg-transparent border border-[#3A3A3A] rounded-[10px] px-[14px] placeholder-[#9A9A9A] outline-none"
              />
              <input
                type="text"
                placeholder="First Name"
                className="w-full h-[46px] bg-transparent border border-[#3A3A3A] rounded-[10px] px-[14px] placeholder-[#9A9A9A] outline-none"
              />
              <input
                type="text"
                placeholder="Phone"
                className="w-full h-[46px] bg-transparent border border-[#3A3A3A] rounded-[10px] px-[14px] placeholder-[#9A9A9A] outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full h-[46px] bg-transparent border border-[#3A3A3A] rounded-[10px] px-[14px] placeholder-[#9A9A9A] outline-none"
              />
            </div>

            <textarea
              placeholder="Your Comment..."
              rows={5}
              className="w-full border border-[#3A3A3A] rounded-[10px] px-[14px] py-[12px] placeholder-[#9A9A9A] outline-none resize-none"
            />

            <button
              type="submit"
              className="bg-[#33B44A] text-white px-[32px] h-[42px] rounded-[8px] text-[14px] font-medium"
            >
              Submit
            </button>

          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;

