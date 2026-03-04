namespace OrdersApi.Models;

public record UpdateOrderRequest(string Title, OrderStatus Status);

public record BulkUpdateRequest(List<string> Ids, OrderStatus Status);

public record OrdersQuery(
    int Page = 1,
    int PageSize = 10,
    string? SortField = null,
    string? SortDir = "asc",
    string? Search = null,
    string? Status = null
);
