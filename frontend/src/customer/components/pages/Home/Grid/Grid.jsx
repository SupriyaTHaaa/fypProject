import React from 'react'



const Grid = () => {
  return (
    <div className="flex justify-center ">
      <div className="grid gap-3 grid-rows-12 grid-cols-12 lg:h-150 px-5 lg:px-20 ml-10">
        <div className="col-span-4 row-span-11 text-white rounded-md">
          <img
            className="w-full h-full object-cover rounded-md"
            src="/images/grid1.webp"
            alt=""
          />
        </div>
        <div className="col-span-2 row-span-6 text-white rounded-md">
          <img
            className="w-full h-full object-cover rounded-md"
            src="https://bohobeachhut.com/cdn/shop/products/boho-beach-hut-boho-dress-short-sleeve-dress-mini-dress-white-dress-hippie-dress-floral-dress-summer-dress-white-s-chic-white-summer-dress-34898052808899.jpg?v=1759851250&width=800"
            alt=""
          />
        </div>
        <div className="col-span-4 row-span-6 text-white rounded-md">
          <img
            className="w-full h-full object-cover rounded-md"
            src="https://i.pinimg.com/736x/93/fb/ec/93fbeccaa318587a07b742be1c7c42bb.jpg"
            alt=""
          />
        </div>

        <div className="col-span-4 row-span-12 text-white rounded-md">
          <img
            className="w-full h-full object-cover rounded-md"
            src="https://i.pinimg.com/736x/2e/af/01/2eaf01b89f186b2c54946807851f9d0d.jpg"
            alt=""
          />
        </div>
        <div className="col-span-4 row-span-6 text-white rounded-md">
          <img
            className="w-full h-full object-cover rounded-md"
            src="https://i.pinimg.com/736x/e0/c8/ba/e0c8bac47c1ade01690a96bfb2ea9d36.jpg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default Grid
