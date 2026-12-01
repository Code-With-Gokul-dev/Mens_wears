import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        isAuthenticated: false,
        isLoading: true,
    },
    reducers: {
        setAuthLoading: (state, action) => {
            state.isLoading = Boolean(action.payload);
        },

        setCredentials: (state, action) => {
            const { user } = action.payload;
            if (user !== undefined) {
                state.user = user;
                state.isAuthenticated = !!user;
            }
            state.isLoading = false;
        },

        logOut: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },
    },
});

export const { setCredentials, logOut, setAuthLoading } = authSlice.actions;
export default authSlice.reducer;