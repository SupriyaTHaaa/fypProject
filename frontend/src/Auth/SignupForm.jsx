import { Button, TextField } from "@mui/material";
import { useFormik } from "formik";
import React from "react";

const SignupForm = () => {
   const formik = useFormik({
      initialValues: {
        email: "",
        otp: "",
        fullName: ""
      },
      onSubmit: (values) => {
        console.log(values);
      },
    });
    return (
      <div>
        <h1 className="text-2xl text-center font-bold text-shadow-neutral-600 pb-5">
          {" "}
          Seller Login{" "}
        </h1>
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div>
            <TextField
              fullWidth
              name="fullName"
              label="Full name"
              value={formik.values.fullName}
              onChange={formik.handleChange}
              error={formik.touched.fullName && Boolean(formik.errors.fullName)}
              helperText={formik.touched.fullName && formik.errors.fullName}
            />
          </div>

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

          <div>
            <Button
              fullWidth
              sx={{ py: "12px" }}
              type="submit"
              variant="contained"
            >
              Create Account
            </Button>
          </div>
        </form>
      </div>
    );
};

export default SignupForm;
