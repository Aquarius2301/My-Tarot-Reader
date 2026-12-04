using MediatR;
using MyTarotReader.Domain.Enums;

namespace MyTarotReader.Application.Features.LiveFeed;

/// <summary>
/// Retrieves recent anonymous user activity for the live feed.
/// </summary>
/// <param name="Limit">Maximum number of items to return.</param>
public record GetLiveFeedQuery(int Limit = 10) : IRequest<GetLiveFeedResult>;

/// <summary>
/// Result of retrieving recent anonymous live feed activities.
/// </summary>
/// <param name="Items">Recent activity items ordered by newest first.</param>
public record GetLiveFeedResult(List<GetLiveFeedItem> Items);

/// <summary>
/// A single anonymous live feed activity item.
/// </summary>
/// <param name="Id">The source record identifier.</param>
/// <param name="ActivityType">The activity type key.</param>
/// <param name="CreatedAt">When the activity occurred.</param>
/// <param name="CardCode">The drawn card code, only for card draws.</param>
/// <param name="IsReversed">Card orientation, only for card draws.</param>
/// <param name="DeepTopic">The spread topic, only for deep tarot readings.</param>
public record GetLiveFeedItem(
    Guid Id,
    string ActivityType,
    DateTimeOffset CreatedAt,
    string? CardCode = null,
    bool? IsReversed = null,
    DeepTarotTopic? DeepTopic = null
);