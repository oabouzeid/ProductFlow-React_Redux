import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  addProduct,
  deleteProduct,
  getAllProduct,
  getProductById,
  UpdateProduct,
} from "../../../Api/ProductApi";

const getAllProductsAction = createAsyncThunk(
  "product/getAllProductsAction",
  async (args, thunkAPI) => {
    try {
      const res = await getAllProduct();
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const getProductByIdAction = createAsyncThunk(
  "product/getProductByIdAction",
  async (id, thunkAPI) => {
    try {
      const res = await getProductById(id);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const addProductAction = createAsyncThunk(
  "product/addProductAction",
  async (product, thunkAPI) => {
    try {
      const res = await addProduct(product);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const updateProductAction = createAsyncThunk(
  "product/updateProductAction",
  async ({ id, product }, thunkAPI) => {
    try {
      const res = await UpdateProduct(id, product);
      return res.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const deleteProductAction = createAsyncThunk(
  "product/deleteProductAction",
  async (id, thunkAPI) => {
    try {
      await deleteProduct(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    products: [],
    error: null,
    isLoading: false,
    product: {},
  },

  reducers: {},

  extraReducers: (builder) => {
    // getAllProductsAction
    builder.addCase(getAllProductsAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getAllProductsAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = action.payload;
    });
    builder.addCase(getAllProductsAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });

    // getProductByIdAction
    builder.addCase(getProductByIdAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(getProductByIdAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.product = action.payload;
    });
    builder.addCase(getProductByIdAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });

    // addProductAction
    builder.addCase(addProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(addProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = [...state.products, action.payload];
    });
    builder.addCase(addProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });

    // updateProductAction
    builder.addCase(updateProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(updateProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = state.products.map((p) =>
        p.id === action.payload.id ? action.payload : p,
      );
    });
    builder.addCase(updateProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });

    // deleteProductAction
    builder.addCase(deleteProductAction.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(deleteProductAction.fulfilled, (state, action) => {
      state.isLoading = false;
      state.products = state.products.filter((p) => p.id !== action.payload);
    });
    builder.addCase(deleteProductAction.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    });
  },
});

export {
  getAllProductsAction,
  getProductByIdAction,
  addProductAction,
  updateProductAction,
  deleteProductAction,
};
export const productReducer = productSlice.reducer;
