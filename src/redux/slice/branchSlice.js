import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getAllBranches,
  getBranchDetails,
  createBranch,
  updateBranch,
  deleteBranch,
} from "api/services/branchService";

const initialState = {
  branches: [],
  // Keep pagination shape consistent with other slices (page/limit/total)
  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },
  selectedBranch: null,
  loading: false,
  success: false,
  error: null,
};

export const fetchAllBranches = createAsyncThunk(
  "BRANCH/FETCH_ALL",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllBranches();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);


export const createNewBranch = createAsyncThunk(
  "BRANCH/CREATE",
  async (payload, { rejectWithValue, dispatch }) => {
    try {
      const response = await createBranch(payload);
      // const statePagination = getState().branch?.pagination || { page: 1, limit: 10 };
      dispatch(fetchAllBranches());
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateBranchData = createAsyncThunk(
  "BRANCH/UPDATE",
  async ({ id, data }, { rejectWithValue, dispatch }) => {
    try {
      const response = await updateBranch(id, data);
      dispatch(fetchAllBranches());
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchBranchDetails = createAsyncThunk(
  "BRANCH/FETCH_DETAILS",
  async (id, { rejectWithValue }) => {
    try {
      const data = await getBranchDetails(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteBranchData = createAsyncThunk(
  "BRANCH/DELETE",
  async (id, { rejectWithValue, dispatch, getState }) => {
    try {
      const response = await deleteBranch(id);
      const statePagination = getState().branch?.pagination || { page: 1, limit: 10 };
      dispatch(fetchAllBranches({ page: statePagination.page, limit: statePagination.limit }));
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const branchSlice = createSlice({
  name: "branch",
  initialState,
  reducers: {
    clearBranchError: (state) => {
      state.error = null;
    },
    clearBranchSuccess: (state) => {
      state.success = false;
    },
    setSelectedBranch: (state, action) => {
      state.selectedBranch = action.payload.data;
    },
    clearSelectedBranch: (state) => {
      state.selectedBranch = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // get all branches
      .addCase(fetchAllBranches.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllBranches.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.error = null;
        const apiData = action.payload?.data || {};
        state.branches = apiData.data || [];
      })
      .addCase(fetchAllBranches.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create new branch
      .addCase(createNewBranch.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createNewBranch.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(createNewBranch.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })

      
      // update branch
      .addCase(updateBranchData.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(updateBranchData.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(updateBranchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      })


      // get single branch
      .addCase(fetchBranchDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBranchDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedBranch = action.payload;
        state.error = null;
      })
      .addCase(fetchBranchDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })



      .addCase(deleteBranchData.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(deleteBranchData.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
        state.error = null;
      })
      .addCase(deleteBranchData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export const {
  clearBranchError,
  clearBranchSuccess,
  setSelectedBranch,
  clearSelectedBranch,
} = branchSlice.actions;

export default branchSlice.reducer;

