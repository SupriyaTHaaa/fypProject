import React from 'react'

const DealCard = ({deal}) => {
  return (
    <div className='w-full cursor-pointer'>
      <img className='border-x-[7px] border-t-[7px] border-black w-full 
      h-48 object-cover object-top'  src={deal.image} alt="" />
      <div className='border-4 border-black bg-black text-white p-2 text-center'>
         <p className='text-2xl font-bold'>
            {deal.discount}%
         </p>
         <p className='font-bold'>
               Shop Now
         </p>
      </div>
    </div>
  )
}

export default DealCard
