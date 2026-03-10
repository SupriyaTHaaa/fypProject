import { Box, Button, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from "@mui/material";
import { useFormik } from "formik";
import React from "react";
import { menLevelTwo } from "../../data/Category/level two/menLevelTwo";

const CreateDealForm = () => {
  const formik = useFormik({
    initialValues: {
      discount: 0,
      category: "",
    },
    onSubmit: (values) => {
      console.log(values);
    },
  });

  return (
    <Box
      component={"form"}
      onSubmit={formik.handleSubmit}
      sx={{ maxWidth: 600, margin: "auto", padding: 3 }}
      className="space-y-6"
    >
      <Typography variant="h4" sx={{ textAlign: "center" }}>
        Create New Deal
      </Typography>

      <div>
        <TextField
          fullWidth
          name="discount"
          label="Discount"
          value={formik.values.discount}
          onChange={formik.handleChange}
        />
      </div>
      <div>
        <FormControl fullWidth required>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            id="category"
            labelId="category_label"
            name="category"
            value={formik.values.category}
            onChange={formik.handleChange}
            label="category"
          >
            <MenuItem value="none">none </MenuItem>
            {menLevelTwo.map((item, index) => (
              <MenuItem key={index} value={item.categoryId}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>

      <div>
        <Button sx={{py: "11px"}} fullWidth type="submit" variant="contained">
           Create Deal 
        </Button>
      </div>
    </Box>
  );
};

export default CreateDealForm;
