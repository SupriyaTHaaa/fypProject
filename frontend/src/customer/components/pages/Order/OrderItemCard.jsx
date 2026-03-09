import { Avatar } from "@mui/material";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import React from "react";
import { useNavigate } from "react-router";

const OrderItemCard = () => {
    const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate("/account/orders/1/item/1")}
      className="text-sm bg-white p-5 space-y-4 border border-gray-200 rounded-md cursor-pointer "
    >
      <div className="flex items-center gap-3">
        <div>
          <Avatar sizes="small" sx={{ bgcolor: "#00927c" }}>
            <ReceiptLongIcon />
          </Avatar>
        </div>
        <div>
          <h1 className="font-bold hover:bg-sky-200">PENDING</h1>
          <p>Arriving by 11/03/2026</p>
        </div>
      </div>
      <div className="p-5 bg-sky-50 flex gap-3">
        <div className="">
          <img className="w-[70px]" src="/images/b-hoodie.jpg" alt="" />
        </div>
        <div className="w-full space-y-2">
          <h1 className="font-bold">Crystal thread</h1>
          <p>Black street wear hoodie </p>
          <p>
            <strong>size : </strong> FREE
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderItemCard;
