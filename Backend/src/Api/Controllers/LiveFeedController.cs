using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyTarotReader.Application.Common.Models;
using MyTarotReader.Application.Features.LiveFeed;

namespace MyTarotReader.Api.Controllers;

[Route("api/live-feed")]
[ApiController]
[ProducesErrorResponseType(typeof(ApiResponse<object>))]
public class LiveFeedController(IMediator mediator) : ControllerBase
{
    /// <summary>
    /// Retrieves recent anonymous user activity for the live feed.
    /// </summary>
    /// <remarks>
    /// Returns at most 20 items, ordered by newest first. Only the drawn card and
    /// orientation for card draws, and the spread topic for deep tarot readings,
    /// are exposed; no user identities, questions, answers, or titles.
    /// </remarks>
    [HttpGet]
    [Authorize]
    [ProducesResponseType(typeof(ApiResponse<GetLiveFeedResult>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetLiveFeedAsync(
        [FromQuery] int limit = 10,
        CancellationToken cancellationToken = default
    )
    {
        var result = await mediator.Send(new GetLiveFeedQuery(limit), cancellationToken);
        return Ok(ApiResponse.Success(result));
    }
}
