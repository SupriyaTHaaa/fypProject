import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import React from "react";
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import IconButton from "@mui/material/IconButton";

const CartItemCard = () => {
  return (
    <div className="border border-gray-300 rounded-md relative">
      {/* Close Button */}
      <div className="absolute top-2 right-2">
        <IconButton size="small" color="primary">
          <CloseIcon />
        </IconButton>
      </div>

      <div className="p-5 flex gap-3">
        <div>
          <img
            className="w-22.5 rounded-md"
            src="https://i.pinimg.com/736x/b6/86/68/b6866811381753c5936c518828ae92b8.jpg"
            alt=""
          />
        </div>

        <div className="space-y-2">
          <h1 className="font-semibold text-lg">Ghandruk Clothing</h1>

          <p className="text-gray-600 font-medium text-sm">
            Comfortable black hoodie made from premium cotton blend fabric for a
            soft feel and streetwear style.
          </p>

          <p className="text-gray-400 text-xs">
            <strong>Sold by:</strong> Ghandruk Clothing Pvt Ltd
          </p>

          <p>
            <strong>7 Days replacement</strong> available
          </p>

          <p className="text-sm text-gray-500">
            <strong>Quantity</strong> : 2
          </p>
        </div>
      </div>

      <Divider />

      <div className="px-5 py-2 flex justify-between items-center">
        <div className="flex items-center gap-2 w-35 justify-between">
          <Button size="small">
            <RemoveIcon />
          </Button>

          <span className="px-3 font-semibold">{2}</span>

          <Button size="small">
            <AddIcon />
          </Button>
        </div>

        <div>
          <p className="text-gray-700 font-semibold">Rs 3000</p>
        </div>
      </div>
    </div>
  );
};


export default CartItemCard;
