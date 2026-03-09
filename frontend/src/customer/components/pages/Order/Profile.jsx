import { Divider } from "@mui/material";
import React from "react";
import Order from "./Order";
import OrderDetails from "./OrderDetails";
import { Route, Routes, useNavigate } from "react-router";
import UserDetails from "../Account/UserDetails";

const menu = [
  { name: "orders", path: "/account/orders" },
  { name: "profile", path: "/account" },
  { name: "Saved Cards", path: "/saved-card" },

  { name: "Addresses", path: "/addresses" },
  { name: "Logout", path: "/" },
];

const Profile = () => {
    const navigate=useNavigate()
  return (
    <div className="px-5 lg:px-52 min-h-screen mt-10">
      <div>
        <h1 className="text-xl font-bold pb-5">Supri</h1>
      </div>
      <Divider />
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:min-h-[78vh]">
        <div
          className="col-span-1 lg:border-r border-gray-200 lg:pr-5 py-5 h-full
          flex flex-row flex-wrap lg:flex-col gap-3"
        >
          {menu.map((item, index) => (
            <div
            onClick={()=> navigate(item.path)}
              className="px-5 py-3 rounded-md hover:bg-sky-300 hover:text-white
              cursor-pointer"
              key={item.path}
            >
              <p>{item.name}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2 lg:pl-5 py-5">
          <Routes>
            <Route path="/" element={<UserDetails/>}/>
            <Route path="/orders" element={<Order />} />
            <Route
              path="/orders/:orderId/item/:orderItemId"
              element={<OrderDetails />}
            />
          </Routes>
          {/* <OrderDetails/> */}
        </div>
      </div>
    </div>
  );
};

export default Profile;
