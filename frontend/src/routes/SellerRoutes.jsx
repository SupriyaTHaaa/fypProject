import React from 'react'
import { Route, Routes } from 'react-router'
import HomePage from '../seller/HomePage/HomePage'
import Products from '../seller/Products/Products'
import AddProducts from '../seller/Products/AddProducts'
import Order from '../customer/components/pages/Order/Order'
import Orders from '../seller/Orders/Orders'
import Account from '../seller/Account/Account'
import Payment from '../seller/Payment/Payment'
import Transaction from '../seller/Transaction/Transaction'

const SellerRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<Products />} />
        <Route path="/add-product" element={<AddProducts />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/account" element={<Account />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/transaction" element={<Transaction />} />
      </Routes>
    </div>
  );
}

export default SellerRoutes
