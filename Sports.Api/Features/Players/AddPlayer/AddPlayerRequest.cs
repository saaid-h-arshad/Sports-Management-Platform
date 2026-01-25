namespace Sports.Api.Features.Players.AddPlayer;

using Sports.Api.Entities;

public class AddPlayerRequest
{
    public string Name { get; set; } = string.Empty;
    public PlayerPosition Position { get; set; }
    public int? TeamId { get; set; }
}