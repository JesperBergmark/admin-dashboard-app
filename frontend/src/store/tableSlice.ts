import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { FilterParams, SortParams } from '../types'

interface TableState {
  page: number
  pageSize: number
  sort: SortParams
  filters: FilterParams
  selectedIds: string[]
}

const initialState: TableState = {
  page: 1,
  pageSize: 10,
  sort: { field: null, direction: 'asc' },
  filters: { search: '', status: 'All' },
  selectedIds: [],
}

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload
      state.selectedIds = []
    },
    setPageSize(state, action: PayloadAction<number>) {
      state.pageSize = action.payload
      state.page = 1
      state.selectedIds = []
    },
    setSort(state, action: PayloadAction<SortParams>) {
      state.sort = action.payload
      state.page = 1
    },
    setFilters(state, action: PayloadAction<Partial<FilterParams>>) {
      state.filters = { ...state.filters, ...action.payload }
      state.page = 1
      state.selectedIds = []
    },
    toggleRowSelection(state, action: PayloadAction<string>) {
      const id = action.payload
      if (state.selectedIds.includes(id)) {
        state.selectedIds = state.selectedIds.filter((x) => x !== id)
      } else {
        state.selectedIds.push(id)
      }
    },
    setSelectedIds(state, action: PayloadAction<string[]>) {
      state.selectedIds = action.payload
    },
    clearSelection(state) {
      state.selectedIds = []
    },
  },
})

export const {
  setPage,
  setPageSize,
  setSort,
  setFilters,
  toggleRowSelection,
  setSelectedIds,
  clearSelection,
} = tableSlice.actions

export default tableSlice.reducer
