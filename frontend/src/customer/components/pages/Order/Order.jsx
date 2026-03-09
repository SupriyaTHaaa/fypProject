import React from 'react'
import OrderItemCard from './OrderItemCard'
import { useNavigate } from 'react-router';

const Order = () => {
    const navigate = useNavigate();
  return (
    <div className="text-sm min-h-screen">
      <div className="pb-5">
        <h1 className="font-semibold"> All orders </h1>
        <p>From anytime</p>
      </div>
      <div className='space-y-2'>
        {[1, 1, 1, 1, 1, 1].map((item, index) => (
          <OrderItemCard  key={index} />
        ))}
      </div>
    </div>
  );
}

export default Order
