import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import { Box, FormControlLabel, Modal, Radio, RadioGroup } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import Addresscard from "./Addresscard";
import AddressForm from "./AddressForm";
import Pricingcard from "../Cart/Pricingcard";


import { useAppDispatch, useAppSelector } from "../../../../Redux Toolkit/store";
import { fetchCart } from "../../../../Redux Toolkit/features/customer/cartSlice";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 500,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
};

const paymentGatewayList = [{ name: "KHALTI" }, { name: "COD" }];

const Checkout = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((store) => store.cart);
  const cartItems = cart.cart?.cartItems || [];

  const [selectedAddress, setSelectedAddress] = useState(0);
  const [paymentGateway, setPaymentGateway] = useState("KHALTI");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const jwt = localStorage.getItem("jwt");
    if (jwt) dispatch(fetchCart(jwt));
  }, [dispatch]);

  const getCartItems = () => {
    return cartItems.map((item) => ({
      id: item.product?._id || item.product,
      name: item.product?.name || "Product",
      price: item.sellingPrice,
      quantity: item.quantity,
    }));
  };

  return (
    <Box className="pt-10 px-5 sm:px-10 md:px-44 lg:px-60 min-h-screen z-0">
      <div className="space-y-5 lg:space-y-0 lg:grid grid-cols-3 lg:gap-9">
        {/* Left: Address */}
        <div className="col-span-2 space-y-5">
          <div className="flex justify-between items-center">
            <span className="font-semibold">Select Delivery Address</span>
            <Button onClick={() => setOpen(true)} variant="outlined">
              Add New Address
            </Button>
          </div>

          <div className="text-xs font-medium space-y-5">
            <p>Saved Addresses</p>
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6].map((item, index) => (
                <Addresscard
                  value={index}
                  selectedValue={selectedAddress}
                  handleChange={(e) => setSelectedAddress(e.target.value)}
                  key={index}
                />
              ))}
            </div>
          </div>

          {/* Address form always visible for entering address */}
          <div className="py-4 px-5 rounded-md border border-gray-300">
            <p className="font-semibold mb-4">Enter Delivery Address</p>
            {/* 
              AddressForm handles order creation itself.
              It dispatches createOrder with address + paymentGateway.
              For KHALTI it will redirect. For COD it creates order directly.
            */}
            <AddressForm paymentGateway={paymentGateway} />
          </div>
        </div>

        {/* Right: Payment */}
        <div className="col-span-1 text-sm space-y-3">
          <section className="space-y-3 border border-gray-300 p-5 rounded-md">
            <h1 className="text-green-600 font-medium pb-2 text-center">
              Choose Payment Method
            </h1>
            <RadioGroup
              row
              value={paymentGateway}
              onChange={(e) => setPaymentGateway(e.target.value)}
            >
              {paymentGatewayList.map((item) => (
                <FormControlLabel
                  value={item.name}
                  control={<Radio />}
                  label={item.name}
                  key={item.name}
                />
              ))}
            </RadioGroup>
          </section>

          <section className="border border-gray-300 rounded-md">
            <Pricingcard cartItems={getCartItems()} />
            <div className="p-5 text-xs text-gray-500 text-center">
              Fill in your address and click "Add Address" to place your order
            </div>
          </section>
        </div>
      </div>

      {/* Keep modal for saved addresses */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={style}>
          <AddressForm paymentGateway={paymentGateway} />
        </Box>
      </Modal>
    </Box>
  );
};

export default Checkout;
