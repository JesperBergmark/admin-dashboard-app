import { configureStore } from '@reduxjs/toolkit'
import { ordersApi } from './api/ordersApi'
import tableReducer from './tableSlice'

export const store = configureStore({
  reducer: {
    table: tableReducer,
    [ordersApi.reducerPath]: ordersApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(ordersApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
