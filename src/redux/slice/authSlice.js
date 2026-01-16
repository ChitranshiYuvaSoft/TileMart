import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { login, ownerRegister } from "api/services/authService";


const initialState = {
    user: null,
    token: null,
    loading: false,
    success: false,
    error: null,
  };

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.error = null;
            state.success = false;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Register Owner
            .addCase(registerOwner.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(registerOwner.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
            })
            .addCase(registerOwner.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // Login Super Admin
            .addCase(loginAdmin.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(loginAdmin.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                state.user = action.payload?.user;
                state.token = action.payload?.token;
                localStorage.setItem("token", state.token);
            })
            .addCase(loginAdmin.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
                state.user = null;
                state.token = null;
            })
    }
})

export const registerOwner = createAsyncThunk("AUTH/REGISTER", async(data, {rejectWithValue}) => {
    try {
        const response = await ownerRegister(data);
        return response;
    } catch (error) {
        return rejectWithValue(error.response?.data || error.message);
    }
});

export const loginAdmin = createAsyncThunk("AUTH/LOGIN/ADMIN", async(data, {rejectWithValue}) => {
    try {
        const response = await login(data);
        return response;
    } catch (error) {
        return rejectWithValue(error.response?.data || error.message);
    }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;