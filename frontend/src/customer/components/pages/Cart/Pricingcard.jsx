import Divider from "@mui/material/Divider";
import React from "react";
import { useAppSelector } from "../../../../Redux Toolkit/store";
import {
  sumCartItemMrpPrice,
  sumCartItemSellingPrice,
} from "../../../../util/sumCartItemPrice";

const Pricingcard = () => {
  const cart = useAppSelector((store) => store.cart);

  // SAFE fallback
  const cartItems = cart.cart?.cartItems || [];

  return (
    <div>
      <div className="space-y-3 p-5">
        <div className="flex justify-between items-center">
          <span>Subtotal</span>
          <span>Rs {sumCartItemMrpPrice(cartItems)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span>Discount</span>
          <span>
            Rs{" "}
            {sumCartItemMrpPrice(cartItems) -
              sumCartItemSellingPrice(cartItems)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span>Shipping</span>
          <span>Rs 79</span>
        </div>

        <div className="flex justify-between items-center">
          <span>Platform fee</span>
          <span>Free</span>
        </div>
      </div>

      <Divider />

      <div className="font-medium px-5 py-2 flex justify-between items-center">
        <span>Total</span>
        <span>Rs {sumCartItemSellingPrice(cartItems) + 79}</span>
      </div>
    </div>
  );
};

export default Pricingcard;
