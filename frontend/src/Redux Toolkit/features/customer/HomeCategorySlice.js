import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../../config/api";

// Thunk to create/fetch home categories
export const createHomeCategories = createAsyncThunk(
  "home/createHomeCategories",
  async (homeCategories, { rejectWithValue }) => {
    try {
      const response = await api.post("/home/categories", homeCategories);
      // Ensure response.data is always an array
      return Array.isArray(response.data) ? response.data : [response.data];
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to fetch home categories",
      );
    }
  },
);

const initialState = {
  // initialize all sections as empty arrays
  homeCategories: {
    CLOTHES_CATEGORIES: [],
    GRID: [],
    SHOP_BY_CATEGORIES: [],
    DEALS: [],
  },
  loading: false,
  error: null,
};

const HomeCategorySlice = createSlice({
  name: "homeCategory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createHomeCategories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createHomeCategories.fulfilled, (state, action) => {
        state.loading = false;

        // group categories by section
        const grouped = action.payload.reduce(
          (acc, category) => {
            const section = category.section;
            if (!acc[section]) acc[section] = [];
            acc[section].push(category);
            return acc;
          },
          {
            CLOTHES_CATEGORIES: [],
            GRID: [],
            SHOP_BY_CATEGORIES: [],
            DEALS: [],
          },
        );

        state.homeCategories = grouped;
      })
      .addCase(createHomeCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default HomeCategorySlice.reducer;
