using MediatR;
using Microsoft.EntityFrameworkCore;
using MyTarotReader.Application.Persistence;

namespace MyTarotReader.Application.Features.LiveFeed;

public class GetLiveFeedQueryHandler(IAppDbContext context)
    : IRequestHandler<GetLiveFeedQuery, GetLiveFeedResult>
{
    private const int MaxLimit = 20;

    public async Task<GetLiveFeedResult> Handle(
        GetLiveFeedQuery request,
        CancellationToken cancellationToken
    )
    {
        var limit = Math.Clamp(request.Limit, 1, MaxLimit);

        var tarotDraws = await context
            .TarotReadings.AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Take(limit)
            .Select(x => new GetLiveFeedItem(
                x.Id,
                "tarot_draw",
                x.CreatedAt,
                x.CardCode,
                x.IsReversed,
                null
            ))
            .ToListAsync(cancellationToken);

        var aiTarotReadings = await context
            .AITarotReadings.AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Take(limit)
            .Select(x => new GetLiveFeedItem(
                x.Id,
                "ai_tarot",
                x.CreatedAt,
                null,
                null,
                null
            ))
            .ToListAsync(cancellationToken);

        var aiDeepTarotReadings = await context
            .AIDeepTarotReadings.AsNoTracking()
            .OrderByDescending(x => x.CreatedAt)
            .Take(limit)
            .Select(x => new GetLiveFeedItem(
                x.Id,
                "ai_deep_tarot",
                x.CreatedAt,
                null,
                null,
                x.Topic
            ))
            .ToListAsync(cancellationToken);

        var items = tarotDraws
            .Concat(aiTarotReadings)
            .Concat(aiDeepTarotReadings)
            .OrderByDescending(x => x.CreatedAt)
            .Take(limit)
            .ToList();

        return new GetLiveFeedResult(items);
    }
}