import React from "react";
import DealCard from "./DealCard";
import Slider from "react-slick";

const Deal = () => {
    const settings = {
      dots: true,
      infinite: true,
      speed: 1500,
      slidesToShow: 4,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 2000,
      
      //cssEase: "linear"
    };
  return (
    <div className="py-5 lg:px-20">
      <div className="slide-container">
        <Slider {...settings}>
          {[1, 1, 1, 1, 1,1].map((item, index) => (
            <div key={index} className="px-2 w-48">
              <DealCard
                deal={{
                  image:
                    "https://i.pinimg.com/736x/82/4e/5f/824e5fb728c98bd012b7db2349f633ba.jpg",
                  discount: "10",
                }}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Deal;
