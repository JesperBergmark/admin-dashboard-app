using OrdersApi.Models;

namespace OrdersApi.Services;

public class OrderService : IOrderService
{
    private readonly List<Order> _orders;

    public OrderService()
    {
        _orders = Seed();
    }

    public PaginatedResponse<Order> GetOrders(OrdersQuery query)
    {
        var source = _orders.AsQueryable();

        if (!string.IsNullOrWhiteSpace(query.Search))
            source = source.Where(o => o.Title.Contains(query.Search, StringComparison.OrdinalIgnoreCase));

        if (!string.IsNullOrWhiteSpace(query.Status) && Enum.TryParse<OrderStatus>(query.Status, out var status))
            source = source.Where(o => o.Status == status);

        source = (query.SortField?.ToLower(), query.SortDir?.ToLower()) switch
        {
            ("title", "desc") => source.OrderByDescending(o => o.Title),
            ("title", _) => source.OrderBy(o => o.Title),
            ("status", "desc") => source.OrderByDescending(o => o.Status),
            ("status", _) => source.OrderBy(o => o.Status),
            ("createdat", "desc") => source.OrderByDescending(o => o.CreatedAt),
            ("createdat", _) => source.OrderBy(o => o.CreatedAt),
            _ => source.OrderByDescending(o => o.CreatedAt),
        };

        var total = source.Count();
        var data = source
            .Skip((query.Page - 1) * query.PageSize)
            .Take(query.PageSize)
            .ToList();

        return new PaginatedResponse<Order>(data, total, query.Page, query.PageSize);
    }

    public Order? GetById(string id) =>
        _orders.FirstOrDefault(o => o.Id == id);

    public Order? Update(string id, UpdateOrderRequest request)
    {
        var order = _orders.FirstOrDefault(o => o.Id == id);
        if (order is null) return null;

        order.Title = request.Title;
        order.Status = request.Status;
        return order;
    }

    public int BulkUpdateStatus(BulkUpdateRequest request)
    {
        var affected = _orders.Where(o => request.Ids.Contains(o.Id)).ToList();
        foreach (var order in affected)
            order.Status = request.Status;
        return affected.Count;
    }

    private static List<Order> Seed()
    {
        var statuses = Enum.GetValues<OrderStatus>();
        var rng = new Random(42);

        return Enumerable.Range(1, 120).Select(i => new Order
        {
            Id = Guid.NewGuid().ToString(),
            Title = $"Order #{1000 + i}",
            Status = statuses[rng.Next(statuses.Length)],
            CreatedAt = DateTime.UtcNow.AddDays(-rng.Next(0, 365)),
        }).ToList();
    }
}
