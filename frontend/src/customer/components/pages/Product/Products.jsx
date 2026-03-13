import React, { useState, useEffect } from "react";
import FilterSection from './FilterSection'
import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import Select from '@mui/material/Select'
import MenuItem from '@mui/material/MenuItem'
import Divider from '@mui/material/Divider'
import ProductCard from './ProductCard'
import Pagination from '@mui/material/Pagination'
import { useParams, useSearchParams } from "react-router";
import store, { useAppDispatch, useAppSelector } from "../../../../Redux Toolkit/store";
import { getAllProducts } from "../../../../Redux Toolkit/features/customer/productSlice";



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


const Products = () => {
    const [sort,setSort]=useState("price_low");
    const {categoryId}=useParams()
    const [searchParams]=useSearchParams();
    const product=useAppSelector(store=>store.product)

    const dispatch=useAppDispatch();

    console.log("category id", categoryId, product)

    const handleSortProduct=(e)=>{
       setSort(e.target.value)
    }

    useEffect(()=>{
       dispatch(getAllProducts({}))
    },[])

  return (
    <div className="mt-10">
      <div className="">
        <h1 className="text-3xl text-center font-bold text-gray-700 pb-5 px-9 uppercase space-x-2">
          WOMEN STREETWEAR
        </h1>
      </div>

      <div className="lg:flex">
        <section className="hidden lg:block w-[20%] min-h-screen border-gray-200">
          <FilterSection />
        </section>

        <section className="w-full lg:w-[80%] space-y-5">
          <div className="flex justify-between items-center px-9 h-10">
            <div></div>
            <FormControl>
              <InputLabel id="demo-simple-select-label">Sort</InputLabel>
              <Select
                labelId="sort"
                id="sort"
                value={sort}
                label="Sort"
                onChange={handleSortProduct}
              >
                <MenuItem value={"price_low"}>Price : Low - High</MenuItem>
                <MenuItem value={"price_high"}>Price : High - Low</MenuItem>
              </Select>
            </FormControl>
          </div>

          <Divider className="mx-9" />

          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-5">
            {product?.products?.map((item, index) => (
              <div key={index*3}>
                <ProductCard item={item} />
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-center">
            <Pagination count={product.totalPages} />
          </div>
        </section>
      </div>
    </div>
  );
}

export default Products
