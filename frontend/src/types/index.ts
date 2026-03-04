export type OrderStatus = 'Active' | 'Inactive' | 'Archived'

export const ORDER_STATUSES: OrderStatus[] = ['Active', 'Inactive', 'Archived']

export interface Order {
  id: string
  title: string
  status: OrderStatus
  createdAt: string
}

export type SortField = keyof Order

export interface SortParams {
  field: SortField | null
  direction: 'asc' | 'desc'
}

export interface FilterParams {
  search: string
  status: OrderStatus | 'All'
}

export interface PaginationParams {
  page: number
  pageSize: number
}

export interface OrdersQueryParams extends PaginationParams, SortParams, FilterParams {}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
}
