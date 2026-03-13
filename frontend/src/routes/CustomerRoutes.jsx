import React from "react";
import Navbar from "../customer/NavBar/NavBar";
import { Route, Routes } from "react-router";
import Home from "../customer/components/pages/Home/Home";
import Products from "../customer/components/pages/Product/Products";
import ProductDetails from "../customer/components/pages/Product/ProductDetails/ProductDetails";
import Cart from "../customer/components/pages/Cart/Cart";
import Checkout from "../customer/components/pages/Checkout/Checkout";
import Profile from "../customer/components/pages/Order/Profile";
import Footer from "../customer/Footer/Footer";
import PaymentSuccess from "../customer/components/pages/Checkout/paymentSuccess";

const CustomerRoutes = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:categoryId" element={<Products />} />
        <Route
          path="/product-details/:categoryId/:name/:productId"
          element={<ProductDetails />}
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout/address" element={<Checkout />} />
        <Route path="/account/*" element={<Profile />} />
        <Route path="/payment/success" element={<PaymentSuccess />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default CustomerRoutes;
