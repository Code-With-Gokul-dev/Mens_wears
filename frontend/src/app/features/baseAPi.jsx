import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { logOut } from "@/app/features/authStore/authServices";

const rawBaseQuery = fetchBaseQuery({
    baseUrl: "/api",
    credentials: "include", // Sends httpOnly cookies automatically
});

// Interceptor: Handle 401 Unauthorized by clearing stale client auth
const baseQueryWithReauth = async (args, api, extraOptions) => {
    const result = await rawBaseQuery(args, api, extraOptions);

    if (result.error && result.error.status === 401) {
        // Do not dispatch logout if login/register themselves returned 401
        const url = typeof args === "string" ? args : args?.url;
        if (url !== "/login" && url !== "/register") {
            api.dispatch(logOut());
        }
    }
    return result;
};

export const baseApi = createApi({
    reducerPath: "baseApi",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["User", "Cart", "Orders", "Products"],
    endpoints: (builder) => ({
        // 1. SIGN UP
        registerUser: builder.mutation({
            query: (userData) => ({
                url: "/register",
                method: "POST",
                body: userData,
            }),
            invalidatesTags: (result, error) => (error ? [] : ["User", "Cart"]),
        }),

        // 2. SIGN IN
        loginApi: builder.mutation({
            query: (credentials) => ({
                url: "/login",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: (result, error) => (error ? [] : ["User", "Cart"]),
        }),

        // 3. ME (Hydration)
        getMe: builder.query({
            query: () => "/me",
            providesTags: ["User"],
        }),

        // 4. LOGOUT
        logout: builder.mutation({
            query: () => ({
                url: "/logout",
                method: "POST",
            }),
            async onQueryStarted(_, { dispatch, queryFulfilled }) {
                try {
                    await queryFulfilled;
                } finally {
                    dispatch(logOut());
                    dispatch(baseApi.util.resetApiState());
                }
            },
        }),
    }),
});

export const {
    useRegisterUserMutation,
    useLoginApiMutation,
    useGetMeQuery,
    useLazyGetMeQuery,
    useLogoutMutation,
} = baseApi;
