import React from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { useFormik } from "formik";
import { Button } from "@mui/material";
import { useAppDispatch } from "../../../../Redux Toolkit/store";
import { createOrder } from "../../../../Redux Toolkit/features/customer/orderSlice";
import { useNavigate } from "react-router";

const AddressForm = ({ paymentGateway }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      mobile: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",
      locality: "",
    },
    onSubmit: async (values) => {
      console.log("Form Submitted", values);

      try {
        const result = await dispatch(
          createOrder({
            address: values,
            jwt: localStorage.getItem("jwt"),
            paymentGateway,
          }),
        ).unwrap(); // unwrap lets us catch errors and read response

        console.log("Order created:", result);

        if (paymentGateway === "KHALTI") {
          // backend returns khaltiLink for Khalti payments
          if (result.khaltiLink) {
            window.location.href = result.khaltiLink; // redirect to Khalti
          } else {
            alert("No Khalti payment link received. Check console.");
            console.log("Full result:", result);
          }
        } else {
          // COD — order created, go to orders page
          alert("Order placed successfully! Pay on delivery.");
          navigate("/account/orders");
        }
      } catch (error) {
        console.error("Order creation failed:", error);
        alert(
          "Failed to create order: " +
            (error?.message || JSON.stringify(error)),
        );
      }
    },
  });

  return (
    <div>
      <Box sx={{ width: "100%" }}>
        <p className="text-xl font-bold text-center pb-5">Contact Details</p>

        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                name="name"
                label="Name"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                name="mobile"
                label="Mobile"
                value={formik.values.mobile}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.mobile && Boolean(formik.errors.mobile)}
                helperText={formik.touched.mobile && formik.errors.mobile}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                name="pinCode"
                label="Pin Code"
                value={formik.values.pinCode}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.pinCode && Boolean(formik.errors.pinCode)}
                helperText={formik.touched.pinCode && formik.errors.pinCode}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                name="address"
                label="Address (house no, Building, street)"
                value={formik.values.address}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.address && Boolean(formik.errors.address)}
                helperText={formik.touched.address && formik.errors.address}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <TextField
                fullWidth
                name="locality"
                label="Locality"
                value={formik.values.locality}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.locality && Boolean(formik.errors.locality)
                }
                helperText={formik.touched.locality && formik.errors.locality}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                name="city"
                label="City"
                value={formik.values.city}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.city && Boolean(formik.errors.city)}
                helperText={formik.touched.city && formik.errors.city}
              />
            </Grid>

            <Grid size={{ xs: 6 }}>
              <TextField
                fullWidth
                name="state"
                label="State"
                value={formik.values.state}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.state && Boolean(formik.errors.state)}
                helperText={formik.touched.state && formik.errors.state}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Button
                sx={{ py: "14px" }}
                type="submit"
                variant="contained"
                fullWidth
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting
                  ? "Processing..."
                  : paymentGateway === "KHALTI"
                    ? "Proceed to Khalti Payment"
                    : "Place COD Order"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </div>
  );
};

export default AddressForm;
