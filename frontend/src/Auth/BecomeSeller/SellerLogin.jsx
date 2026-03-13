import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import store, { useAppDispatch, useAppSelector} from "../../Redux Toolkit/store"
import { sendLoginOtp, verifyLoginOtp } from "../../Redux Toolkit/features/seller/sellerAuthentication";
import {useNavigate} from "react-router";

import { sendLoginSignupOtp } from "../../Redux Toolkit/features/Auth/AuthSlice";

const SellerLogin = () => {
  const {sellerAuth, auth}=useAppSelector(store=>store)
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const formik = useFormik({
    initialValues: {
      email: "",
      otp: "",
    },
    onSubmit: (values) => {
      console.log(values);
      dispatch(verifyLoginOtp({...values, navigate}));
    },
  });

  const handleSentOtp = ()=>{
    dispatch(sendLoginSignupOtp({email:formik.values.email}))
  }

  return (
    <div>
      <h1 className="text-2xl text-center font-bold text-shadow-neutral-600 pb-5">
        {" "}
        Seller Login{" "}
      </h1>
      <div className="space-y-5">
        <div>
          <TextField
            fullWidth
            name="email"
            label="E-mail"
            value={formik.values.email}
            onChange={formik.handleChange}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </div>
        {auth.otpSent && (
          <div>
            <TextField
              fullWidth
              name="otp"
              label="otp"
              value={formik.values.otp}
              onChange={formik.handleChange}
              error={formik.touched.otp && Boolean(formik.errors.otp)}
              helperText={formik.touched.otp && formik.errors.otp}
            />
          </div>
        )}
        <div>
          <Button
            onClick={auth.otpSent ? formik.handleSubmit : handleSentOtp}
            fullWidth
            sx={{ py: "12px" }}
            type="submit"
            variant="contained"
          >
            {auth.otpSent ? "Login" : "sent otp"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SellerLogin;
