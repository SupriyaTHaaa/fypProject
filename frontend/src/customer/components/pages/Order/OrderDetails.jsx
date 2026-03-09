import { Box, Button, Divider } from '@mui/material'
import React from 'react'
import OrderStepper from './OrderStepper';
import PaymentIcon from "@mui/icons-material/Payment";

const OrderDetails = () => {
  return (
    <Box className="space-y-5">
      <section
        className="flex flex-col gap-5 justify-center
        items-center"
      >
        <img className="w-[100px]" src="/images/b-hoodie.jpg" alt="" />

        <div className="text-sm space-y-1 text-center">
          <h1>{"Crystal thread"}</h1>
          <p>{"Black street wear hoodie"}</p>
          <p>{"size: FREE"}</p>
        </div>
      </section>

      <section className="border border-gray-200 p-5">
        <OrderStepper />
      </section>
      
      <section className="border border-gray-200 p-5">
        <h1 className="font-bold pb-3">Delivery Address</h1>
        <div className="text-sm space-y-2">
          <div className="flex gap-5 font-medium">
            <p>Ram bhandari</p>
            <Divider flexItem orientation="vertical" />
            <p>9876543210</p>
          </div>
          <p>Akha hospital, pokhara</p>
        </div>
      </section>
      <section className="border border-gray-200 space-y-4">
        <div className="flex justify-between text-sm pt-5 px-5">
          <div className="space-y-1">
            <p>
              {" "}
              You saved <span className="text-green-400">Rs 5000.00 </span>on
              this item
            </p>
          </div>
          <p>Rs 12000.00</p>
        </div>
        <div className="px-5 pb-4">
          <div className="bg-sky-50 px-5 py-2 text-xs font-medium flex items-center gap-3">
            <PaymentIcon />
            <p>Pay on Delivery</p>
          </div>

        </div>

        <div className='px-5 pb-5'>
          <p className='text-xs'><strong>Sold by :</strong> Ghandruk-clothing</p>
        </div>

        <div className='p-10'>
           <Button fullWidth variant='outlined'>
            Cancel Order
           </Button>
        </div>

      </section>
    </Box>
  );
}

export default OrderDetails
