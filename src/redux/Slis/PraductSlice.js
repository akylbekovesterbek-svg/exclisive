import { createSlice } from "@reduxjs/toolkit";
import { getPraduct } from "../Thank/thank";

const praductSlice = createSlice({
    name: "praduct",
    initialState: {
        product: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPraduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPraduct.fulfilled, (state, action) => {
                state.loading = false;
                state.product = action.payload;
            })
            .addCase(getPraduct.rejected, (state , action) => {
                state.loading = false;
                state.error = action.payload;
            })
    }
})
export default praductSlice.reducer