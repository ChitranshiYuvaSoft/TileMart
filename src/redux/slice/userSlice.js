import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
    getOwnerDetails,
    approveOwner,
    // updateOwner,
    deleteOwner,
    // createOwner,
    // getAllOwners,
    getAllOwnersData
} from "api/services/userService";

const initialState = {
    owners: [],
    pagination: {
        page: 1,
        limit: 10,
        total: 0,
    },
    selectedOwner: null,
    loading: false,
    success: false,
    error: null,
};


const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        clearSuccess: (state) => {
            state.success = false;
        },
        setSelectedOwner: (state, action) => {
            state.selectedOwner = action.payload;
        },
        clearSelectedOwner: (state) => {
            state.selectedOwner = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Get All Owners
            .addCase(fetchAllOwners.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllOwners.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;
                state.success = true;
                state.owners = action.payload.data;
                state.pagination = action.payload.pagination;
            })
            .addCase(fetchAllOwners.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Get Owner Details
            .addCase(fetchOwnerDetails.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOwnerDetails.fulfilled, (state, action) => {
                state.loading = false;
                state.selectedOwner = action.payload?.data || action.payload;
                state.error = null;
            })
            .addCase(fetchOwnerDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            // Approve Owner
            .addCase(approveOwnerData.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(approveOwnerData.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                const approvedOwner = action.payload?.data || action.payload;
                if (approvedOwner) {
                    state.owners = state.owners.map(owner =>
                        owner._id === approvedOwner._id ? approvedOwner : owner
                    );
                    if (state.selectedOwner?._id === approvedOwner._id) {
                        state.selectedOwner = approvedOwner;
                    }
                }
            })
            .addCase(approveOwnerData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // Create Owner
            // .addCase(createNewOwner.pending, (state) => {
            //     state.loading = true;
            //     state.error = null;
            //     state.success = false;
            // })
            // .addCase(createNewOwner.fulfilled, (state, action) => {
            //     state.loading = false;
            //     state.success = true;
            //     state.error = null;
            //     const newOwner = action.payload?.data || action.payload;
            //     if (newOwner) {
            //         state.owners = [newOwner, ...state.owners];
            //     }
            // })
            // .addCase(createNewOwner.rejected, (state, action) => {
            //     state.loading = false;
            //     state.error = action.payload;
            //     state.success = false;
            // })

            // Update Owner
            .addCase(updateOwnerData.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(updateOwnerData.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.error = null;
                const updatedOwner = action.payload?.data || action.payload;
                if (updatedOwner) {
                    state.owners = state.owners.map(owner =>
                        owner._id === updatedOwner._id ? updatedOwner : owner
                    );
                    if (state.selectedOwner?._id === updatedOwner._id) {
                        state.selectedOwner = updatedOwner;
                    }
                }
            })
            .addCase(updateOwnerData.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })

            // Delete Owner
            // .addCase(deleteOwnerData.pending, (state) => {
            //     state.loading = true;
            //     state.error = null;
            //     state.success = false;
            // })
            // .addCase(deleteOwnerData.fulfilled, (state, action) => {
            //     state.loading = false;
            //     state.success = true;
            //     state.error = null;
            //     const deletedId = action.payload?.data?._id || action.payload?._id || action.meta?.arg?.id || action.meta?.arg;
            //     if (deletedId) {
            //         state.owners = state.owners.filter(owner => owner._id !== deletedId);
            //         if (state.selectedOwner?._id === deletedId) {
            //             state.selectedOwner = null;
            //         }
            //     }
            // })
            // .addCase(deleteOwnerData.rejected, (state, action) => {
            //     state.loading = false;
            //     state.error = action.payload;
            //     state.success = false;
            // })
    }
});


export const fetchAllOwners = createAsyncThunk(
    "USER/FETCH_ALL_OWNERS",
    async ({ page = 1, limit = 10 }, { rejectWithValue }) => {
        try {
            return await getAllOwnersData(page, limit);
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);


export const fetchOwnerDetails = createAsyncThunk(
    "USER/FETCH_OWNER_DETAILS",
    async (id, { rejectWithValue }) => {
        try {
            const response = await getOwnerDetails(id);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const approveOwnerData = createAsyncThunk(
    "USER/APPROVE_OWNER",
    async (payload, { rejectWithValue, dispatch, getState }) => {
        try {
            // Accept either an id or an object: { id, page, limit }
            const { id, page: p, limit: l } = (payload && typeof payload === 'object' && payload.id) ? payload : { id: payload };
            const response = await approveOwner(id);
            // Prefer passed values; fall back to current state pagination
            const statePagination = getState().user?.pagination || { page: 1, limit: 10 };
            const page = typeof p !== 'undefined' ? p : statePagination.page;
            const limit = typeof l !== 'undefined' ? l : statePagination.limit;
            dispatch(fetchAllOwners({ page, limit }));
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

export const deleteOwnerData = createAsyncThunk(
    "USER/DELETE_OWNER",
    async (payload, { rejectWithValue, dispatch, getState }) => {
        try {
            // Accept either an id or an object: { id, page, limit }
            const { id, page: p, limit: l } = (payload && typeof payload === 'object' && payload.id) ? payload : { id: payload };
            const response = await deleteOwner(id);
            // Re-fetch owners using provided pagination or fall back to state
            const statePagination = getState().user?.pagination || { page: 1, limit: 10 };
            const page = typeof p !== 'undefined' ? p : statePagination.page;
            const limit = typeof l !== 'undefined' ? l : statePagination.limit;
            dispatch(fetchAllOwners({ page, limit }));
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Delete multiple owners (bulk delete)
export const deleteMultipleOwners = createAsyncThunk(
    "USER/DELETE_MULTIPLE_OWNERS",
    async (payload, { rejectWithValue, dispatch, getState }) => {
        try {
            // payload can be an array of ids or object { ids, page, limit }
            const ids = Array.isArray(payload) ? payload : (payload?.ids || []);
            const pageArg = payload && payload.page;
            const limitArg = payload && payload.limit;

            // Run deletes in parallel
            await Promise.all(ids.map((id) => deleteOwner(id)));

            // Re-fetch owners using provided pagination or fall back to state
            const statePagination = getState().user?.pagination || { page: 1, limit: 10 };
            const page = typeof pageArg !== 'undefined' ? pageArg : statePagination.page;
            const limit = typeof limitArg !== 'undefined' ? limitArg : statePagination.limit;
            dispatch(fetchAllOwners({ page, limit }));

            return { deletedIds: ids };
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// Approve multiple owners (bulk approve)
export const approveMultipleOwners = createAsyncThunk(
    "USER/APPROVE_MULTIPLE_OWNERS",
    async (payload, { rejectWithValue, dispatch, getState }) => {
        try {
            // payload can be an array of ids or object { ids, page, limit }
            const ids = Array.isArray(payload) ? payload : (payload?.ids || []);
            const pageArg = payload && payload.page;
            const limitArg = payload && payload.limit;

            // Run approvals in parallel using the approveOwner service
            await Promise.all(ids.map((id) => approveOwner(id)));

            // Re-fetch owners using provided pagination or fall back to state
            const statePagination = getState().user?.pagination || { page: 1, limit: 10 };
            const page = typeof pageArg !== 'undefined' ? pageArg : statePagination.page;
            const limit = typeof limitArg !== 'undefined' ? limitArg : statePagination.limit;
            dispatch(fetchAllOwners({ page, limit }));

            return { approvedIds: ids };
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);

// export const createNewOwner = createAsyncThunk(
//     "USER/CREATE_OWNER",
//     async (data, { rejectWithValue }) => {
//         try {
//             const response = await createOwner(data);
//             return response;
//         } catch (error) {
//             return rejectWithValue(error.response?.data || error.message);
//         }
//     }
// );

export const updateOwnerData = createAsyncThunk(
    "USER/UPDATE_OWNER",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await updateOwner(id, data);
            return response;
        } catch (error) {
            return rejectWithValue(error.response?.data || error.message);
        }
    }
);




export const { clearError, clearSuccess, setSelectedOwner, clearSelectedOwner } = userSlice.actions;
export default userSlice.reducer;
