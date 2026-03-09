import Divider from '@mui/material/Divider';
import React from 'react'

const Pricingcard = () => {
  return (
    <div className="">
      <div className="space-y-3 p-5">
        <div className="flex justify-between items-center ">
          <span>Subtotal</span>
          <span> Rs {2500}</span>
        </div>

        <div className="flex justify-between items-center ">
          <span>Discount</span>
          <span> Rs {200}</span>
        </div>

        <div className="flex justify-between items-center ">
          <span>Shipping</span>
          <span> Rs {79}</span>
        </div>

        <div className="flex justify-between items-center ">
          <span>Platform fee</span>
          <span> Free</span>
        </div>
      </div>

      <Divider/>
      <div className='font-medium px-5 py-2 flex justify-between items-center'>
        <span>Total</span>
        <span>Rs {2500} </span>
      </div>
    </div>
  );
}

export default Pricingcard
