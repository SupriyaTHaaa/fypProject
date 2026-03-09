import React from 'react'

const HomeCategoryCard = () => {
  return (
    <div
      className="flex gap-3 flex-col justify-center items-center
    group cursor-pointer"
    >
      <div className="custom-border w-37.5 lg:w-62.25 h-37.5 lg:h-62.25 rounded-full bg-indigo-300">
        <img
          className="group-hover:scale-95 transition-transform transform duration-700 object-cover object-top h-full w-full rounded-full"
          src="/images/nightwear.jpg"
          alt=""
        />
      </div>
      <h1 className="font-medium">{"Sleepwear"}</h1>
    </div>
  );
}

export default HomeCategoryCard
