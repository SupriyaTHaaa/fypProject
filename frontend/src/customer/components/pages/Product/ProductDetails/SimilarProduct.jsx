import React from 'react'
import ProductCard from '../ProductCard'

const product = {
  images: [
    "/images/b-hoodie.jpg",
    "/images/b-hoodie2.jpg",
    "/images/b-hoodie3.jpg",
  ],
  seller: {
    businessDetails: {
      businessName: "Ghandruk clothing",
    },
  },
};

const SimilarProduct = () => {
  return (
    <div className='grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-2 grid-cols-1
    justify-between gap-2 gap-y-8'>
       {[1,1,1,1,1,1,1].map((item)=><ProductCard item={product}/>)}
    </div> 
  )
}

export default SimilarProduct
