using Microsoft.AspNetCore.Mvc;
using OrdersApi.Models;
using OrdersApi.Services;

namespace OrdersApi.Controllers;

[ApiController]
[Route("api/orders")]
public class OrdersController(IOrderService orderService) : ControllerBase
{
    [HttpGet]
    public IActionResult GetOrders([FromQuery] OrdersQuery query)
    {
        var result = orderService.GetOrders(query);
        return Ok(result);
    }

    [HttpGet("{id}")]
    public IActionResult GetOrder(string id)
    {
        var order = orderService.GetById(id);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPut("{id}")]
    public IActionResult UpdateOrder(string id, [FromBody] UpdateOrderRequest request)
    {
        var order = orderService.Update(id, request);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPost("bulk")]
    public IActionResult BulkUpdate([FromBody] BulkUpdateRequest request)
    {
        if (request.Ids is null || request.Ids.Count == 0)
            return BadRequest("No IDs provided.");

        var affected = orderService.BulkUpdateStatus(request);
        return Ok(new { affected });
    }
}
