using OrdersApi.Models;

namespace OrdersApi.Services;

public interface IOrderService
{
    PaginatedResponse<Order> GetOrders(OrdersQuery query);
    Order? GetById(string id);
    Order? Update(string id, UpdateOrderRequest request);
    int BulkUpdateStatus(BulkUpdateRequest request);
}
