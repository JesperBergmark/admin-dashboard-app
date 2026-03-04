import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import {
  setPage,
  setPageSize,
  setSort,
  setFilters,
  toggleRowSelection,
  setSelectedIds,
  clearSelection,
} from '@/store/tableSlice'
import { useGetOrdersQuery, useBulkUpdateStatusMutation, useUpdateOrderMutation } from '@/store/api/ordersApi'
import { OrdersTableOrganism, OrdersToolbarOrganism } from '@/components/organisms'
import { TablePaginationMolecule, OrderDetailDrawerMolecule } from '@/components/molecules'
import type { Order, OrderStatus } from '@/types'

export function OrdersPage() {
  const dispatch = useAppDispatch()
  const { page, pageSize, sort, filters, selectedIds } = useAppSelector(
    (state) => state.table,
  )

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)

  const queryParams = { page, pageSize, ...sort, ...filters }
  const { data, isLoading, isError } = useGetOrdersQuery(queryParams)
  const [bulkUpdateStatus, { isLoading: isBulkLoading }] = useBulkUpdateStatusMutation()
  const [updateOrder, { isLoading: isUpdating }] = useUpdateOrderMutation()

  async function handleUpdateOrder(id: string, title: string, status: OrderStatus) {
    await updateOrder({ id, title, status })
  }

  async function handleBulkUpdate(status: OrderStatus) {
    await bulkUpdateStatus({ ids: selectedIds, status })
    dispatch(clearSelection())
  }

  return (
    <div className="h-screen overflow-hidden bg-background">
      <div className="h-full max-w-7xl mx-auto px-6 py-8 flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage and review all orders
          </p>
        </div>

        <div className="flex flex-col gap-4 flex-1 min-h-0">
          <OrdersToolbarOrganism
            filters={filters}
            onFiltersChange={(updated) => dispatch(setFilters(updated))}
            selectedCount={selectedIds.length}
            onBulkUpdate={handleBulkUpdate}
            onClearSelection={() => dispatch(clearSelection())}
            isBulkLoading={isBulkLoading}
          />

          <div className="flex-1 min-h-0 overflow-auto rounded-md border">
            <OrdersTableOrganism
              orders={data?.data ?? []}
              selectedIds={selectedIds}
              sort={sort}
              onSort={(params) => dispatch(setSort(params))}
              onToggleRow={(id) => dispatch(toggleRowSelection(id))}
              onSelectAll={(ids) => dispatch(setSelectedIds(ids))}
              onRowClick={setSelectedOrder}
              isLoading={isLoading}
              isError={isError}
            />
          </div>

          <TablePaginationMolecule
            page={page}
            pageSize={pageSize}
            total={data?.total ?? 0}
            onPageChange={(p) => dispatch(setPage(p))}
            onPageSizeChange={(s) => dispatch(setPageSize(s))}
          />
        </div>
      </div>

      <OrderDetailDrawerMolecule
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onSave={handleUpdateOrder}
        isSaving={isUpdating}
      />
    </div>
  )
}
