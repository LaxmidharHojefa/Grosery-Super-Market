import React from "react";
import HeroSlider from "./HeroSlider";
import ShopByCategory from "./ShopByCategory";
import DiscountItems from "./DiscountItems";
import PopularItems from "./PopularItems";
import DealOfWeek from "./DealOfWeek";
import AdTestimonial from "./AdTestimonial";
import NewsBlog from "./NewsBlog";

const Home = () => {
  return (
    <>
      <HeroSlider />
      <ShopByCategory />
      <DiscountItems />
      <PopularItems />
      <DealOfWeek />
      <AdTestimonial />
      <NewsBlog />
    </>
  );
};

export default Home;

