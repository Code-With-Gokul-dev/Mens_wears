import { baseApi } from "./baseAPi";

export const productApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: (params) => {
                const qs = params ? new URLSearchParams(params).toString() : ''
                return `/product${qs ? '?' + qs : ''}`
            },
            providesTags: ['Products'],
        }),
        getProduct: builder.query({
            query: (id) => `/product/${id}`,
            providesTags: ['Products'],
        }),
        createProduct: builder.mutation({
            query: (formData) => ({
                url: '/product',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['Products'],
        }),
        deleteProduct: builder.mutation({
            query: (id) => ({
                url: `/product/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Products'],
        }),
    }),
})

export const {
    useGetProductsQuery,
    useGetProductQuery,
    useCreateProductMutation,
    useDeleteProductMutation,
} = productApi
