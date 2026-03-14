import React, { useEffect, useState } from "react";
import "./productCard.css";
import { useNavigate } from "react-router";
import { addItemToCart } from "../../../../Redux Toolkit/features/customer/cartSlice";
import { useAppDispatch } from "../../../../Redux Toolkit/store";

const ProductCard = ({ item }) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();


  useEffect(() => {
    let interval;

    if (isHovered && item.images?.length > 1) {
      interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % item.images.length);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isHovered, item.images]);

 

  return (
    <div
      onClick={() =>
        navigate(`/product-details/${item.category}/${item.title}/${item._id}`)
      }
      className="group w-[250px] cursor-pointer transform transition-all duration-300 hover:shadow-lg hover:scale-105 mt-5"
    >
      <div
        className="relative h-80 overflow-hidden rounded-md cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {item.images?.map((image, index) => (
          <img
            key={index}
            src={image}
            className="absolute top-0 left-0 w-full h-full object-cover transition-transform duration-500"
            style={{
              transform: `translateX(${(index - currentImage) * 100}%)`,
            }}
          />
        ))}
      </div>

      <div className="pt-3 space-y-1">
        <h2 className="font-semibold text-lg">
          {item?.seller?.businessDetails?.businessName || "Unknown Seller"}
        </h2>

        <p className="text-gray-600">{item.title}</p>

        <div className="flex gap-3 items-center leading-none">
          <span className="text-green-600 font-semibold">
            NRs {item.sellingPrice}
          </span>
          <span className="line-through text-gray-400">
            NRs {item.mrpPrice}
          </span>
          <span className="text-green-500 font-semibold">
            {item.discountPercent}% off
          </span>
        </div>
      </div>
    </div>
  );
};


export default ProductCard;
