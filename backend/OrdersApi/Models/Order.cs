namespace OrdersApi.Models;

public enum OrderStatus
{
    Active,
    Inactive,
    Archived
}

public class Order
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public string Title { get; set; } = string.Empty;
    public OrderStatus Status { get; set; }
    public DateTime CreatedAt { get; set; }
}
