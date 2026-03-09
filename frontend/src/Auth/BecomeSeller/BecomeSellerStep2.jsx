import { Grid, TextField } from "@mui/material";
import React from "react";

const BecomeSellerStep2 = ({ formik }) => {
  return (
    <div>
      <Grid container spacing={3}>
        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            name="pickupAddress.name"
            label="Name"
            value={formik.values.pickupAddress.name}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={formik.touched.name && Boolean(formik.error.name)}
            helperText={formik.touched.name && formik.error.name}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <TextField
            fullWidth
            name="pickupAddress.mobile"
            label="Mobile"
            value={formik.values.pickupAddress.mobile}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={formik.touched.mobile && Boolean(formik.error.mobile)}
            helperText={formik.touched.mobile && formik.error.mobile}
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <TextField
            fullWidth
            name="pickupAddress.pincode"
            label="PinCode"
            value={formik.values.pickupAddress.pincode}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.pickupAddress?.pincode &&
              Boolean(formik.error.pickupAddress?.pincode)
            }
            helperText={
              formik.touched.pickupAddress?.pincode &&
              formik.error.pickupAddress?.pincode
            }
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            name="pickupAddress.address"
            label="Address"
            value={formik.values.pickupAddress.address}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.pickupAddress?.address &&
              Boolean(formik.error.pickupAddress?.address)
            }
            helperText={
              formik.touched.pickupAddress?.address &&
              formik.error.pickupAddress?.address
            }
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <TextField
            fullWidth
            name="pickupAddress.locality"
            label="Locality/Town"
            value={formik.values.pickupAddress.locality}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.pickupAddress?.locality &&
              Boolean(formik.error.pickupAddress?.locality)
            }
            helperText={
              formik.touched.pickupAddress?.locality &&
              formik.error.pickupAddress?.locality
            }
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <TextField
            fullWidth
            name="pickupAddress.city"
            label="City"
            value={formik.values.pickupAddress.city}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.pickupAddress?.city &&
              Boolean(formik.error.pickupAddress?.city)
            }
            helperText={
              formik.touched.pickupAddress?.city &&
              formik.error.pickupAddress?.city
            }
          />
        </Grid>

        <Grid size={{ xs: 6 }}>
          <TextField
            fullWidth
            name="pickupAddress.state"
            label="State"
            value={formik.values.pickupAddress.state}
            onChange={formik.onChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.pickupAddress?.state &&
              Boolean(formik.error.pickupAddress?.state)
            }
            helperText={
              formik.touched.pickupAddress?.state &&
              formik.error.pickupAddress?.state
            }
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default BecomeSellerStep2;
