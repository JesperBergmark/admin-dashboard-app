namespace OrdersApi.Models;

public record PaginatedResponse<T>(
    IEnumerable<T> Data,
    int Total,
    int Page,
    int PageSize
);
