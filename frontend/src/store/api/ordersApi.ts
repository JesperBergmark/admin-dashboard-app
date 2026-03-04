import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { Order, OrderStatus, OrdersQueryParams, PaginatedResponse } from '@/types'

export const ordersApi = createApi({
  reducerPath: 'ordersApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL ?? 'http://localhost:5000/api' }),
  tagTypes: ['Order'],
  endpoints: (builder) => ({
    getOrders: builder.query<PaginatedResponse<Order>, OrdersQueryParams>({
      query: (params) => {
        const searchParams = new URLSearchParams()
        searchParams.set('page', String(params.page))
        searchParams.set('pageSize', String(params.pageSize))
        if (params.field) {
          searchParams.set('sortField', params.field)
          searchParams.set('sortDir', params.direction)
        }
        if (params.search) searchParams.set('search', params.search)
        if (params.status !== 'All') searchParams.set('status', params.status)
        return `/orders?${searchParams.toString()}`
      },
      providesTags: ['Order'],
    }),

    updateOrder: builder.mutation<Order, Partial<Order> & { id: string }>({
      query: ({ id, ...patch }) => ({
        url: `/orders/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: ['Order'],
    }),

    bulkUpdateStatus: builder.mutation<void, { ids: string[]; status: OrderStatus }>({
      query: (body) => ({
        url: '/orders/bulk',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Order'],
    }),
  }),
})

export const {
  useGetOrdersQuery,
  useUpdateOrderMutation,
  useBulkUpdateStatusMutation,
} = ordersApi
