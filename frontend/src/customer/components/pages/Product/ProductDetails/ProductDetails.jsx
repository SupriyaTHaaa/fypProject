import React, { useEffect, useState } from 'react'
import StarIcon from "@mui/icons-material/Star";
import Divider from '@mui/material/Divider';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import WalletIcon from "@mui/icons-material/Wallet";
import Button from '@mui/material/Button';
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import SimilarProduct from './SimilarProduct';
import store, { useAppDispatch, useAppSelector } from '../../../../../Redux Toolkit/store';
import { fetchProductById } from '../../../../../Redux Toolkit/features/customer/productSlice';
import { useParams } from 'react-router';
import { addItemToCart } from '../../../../../Redux Toolkit/features/customer/cartSlice';

const images = [
  "/images/b-hoodie.jpg",
  "/images/b-hoodie2.jpg",
  "/images/b-hoodie3.jpg",
];

const ProductDetails = () => {
    const [currentImage, setCurrentImage]=useState(0);
    const [quantity, setQuantity] = useState(1);
    const dispatch=useAppDispatch();
    const product=useAppSelector(store=>store.product)
    const {productId,categoryId}=useParams();

    useEffect(()=>{
      dispatch(fetchProductById(productId))
    },[dispatch])

    const handleChangeCurrentImage = (index) => setCurrentImage(index);
    const handleQuantityChange=(value )=>setQuantity(value+quantity)

    const handleAddCartItem = ()=>{
        const request = {
          size:"M",
          productId:product.product?._id,
          quantity:quantity
        }
         dispatch(addItemToCart({jwt:localStorage.getItem("jwt"),request}))
      }


  return (
    <div className="min-h-screen px-5 lg:px-20 pt-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <section className="flex flex-col lg:flex-row gap-5">
          <div className="w-full lg:w-[15%] flex  flex-col gap-3">
            {product.product?.images.map((item, index) => (
              <img
                onClick={() => handleChangeCurrentImage(index)}
                className="lg:w-full w-12.5 cursor-pointer 
                 rounded-md"
                src={item}
              />
            ))}
          </div>

          <div className="w-full lg-w-[85%]">
            <img
              src={product.product?.images[currentImage]}
              className="w-full rounded-md"
              alt=""
            />
          </div>
        </section>
        <section>
          <h1 className="font-bold text-lg text-emerald-600 ">
            Ghandruk Clothing
          </h1>
          <p className="text-gray-500 font-semibold">
            {product.product?.title}
          </p>
          <div className="flex justify-between items-center py-2 border border-gray-200 w-45 px-3 mt-5">
            <div className="flex gap-1 items-center">
              <span>4</span>
              <StarIcon color="primary" />
            </div>
            <Divider orientation="vertical" flexItem></Divider>
            <span>478 Rating</span>
          </div>

          <div className="space-y-2 pt-5">
            <div className="flex gap-3 items-center price">
              <span className="text-green-600 font-semibold">Rs {product.product?.sellingPrice}</span>
            <span className="line-through text-gray-400">Rs {product.product?.mrpPrice}</span>
              <span className="text-green-500 font-semibold">{product.product?.discountPercent}% off</span>
            </div>
            <p className="text-sm">
              {" "}
              Inclusive of all taxes. Free Shipping above Rs 1500.
            </p>
          </div>

          <div className="mt-7 space-y-3">
            <div className="flex items-center gap-4">
              <VerifiedUserIcon color="primary" />
              <p>Authentic & Quality Assured</p>
            </div>
            <div className="flex items-center gap-4">
              <WorkspacePremiumIcon color="primary" />
              <p>100% Money back guarantee</p>
            </div>
            <div className="flex items-center gap-4">
              <LocalShippingIcon color="primary" />
              <p>Free Shipping & Returns</p>
            </div>
            <div className="flex items-center gap-4">
              <WalletIcon color="primary" />
              <p>Pay on delivery might be available </p>
            </div>
          </div>

          <div className="mt-7 space-y-2">
            <h1>QUANITTY</h1>

            <div className="flex items-center gap-2 w-35 justify-between">
              <Button
                onClick={() => handleQuantityChange(-1)}
                variant="outlined"
              >
                {" "}
                <RemoveIcon />
              </Button>
              <span> {quantity} </span>
              <Button
                onClick={() => handleQuantityChange(1)}
                variant="outlined"
              >
                {" "}
                <AddIcon />{" "}
              </Button>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-5">
            <Button
              startIcon={<AddShoppingCartIcon />}
              variant="outlined"
              fullWidth
              sx={{ py: "1rem" }}
              onClick={handleAddCartItem}
            >
              Add to Bag
            </Button>
            <Button
              startIcon={<FavoriteBorderIcon />}
              variant="outlined"
              fullWidth
              sx={{ py: "1rem" }}
            >
              WishList
            </Button>
          </div>

          <div className="mt-5">
            <p>

              {product.product?.description}
            </p>
          </div>
        </section>
      </div>
      <section className='mt-20'>
        <h1 className='text-lg font-bold'> Similar Product </h1>
        <div className='pt-5'>
           <SimilarProduct/> 
        </div>
      </section>
    </div>
  );
}

export default ProductDetails
