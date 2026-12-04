using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using MyTarotReader.Api.Helpers;
using MyTarotReader.Application.Common.Models;
using MyTarotReader.Application.Features.Streak;

namespace MyTarotReader.Api.Controllers;

[Route("api/streak")]
[ApiController]
[ProducesErrorResponseType(typeof(ApiResponse<object>))]
public class StreakController(IMediator mediator) : ControllerBase
{
    /// <summary>
    /// Retrieves the current streak information for the authenticated user.
    /// </summary>
    /// <remarks>
    /// Returns the cycle day, cycle length, current and longest streak, today's reward,
    /// the next reward, whether the streak saver is still unused this month, and whether
    /// the user already checked in today. Returns default streak values when the user has
    /// no streak yet.
    /// </remarks>
    [HttpGet]
    [Authorize]
    [ProducesResponseType(typeof(ApiResponse<GetStreakResult>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> GetStreakAsync(CancellationToken cancellationToken)
    {
        var userId = JwtHelper.GetUserId(HttpContext);

        var result = await mediator.Send(new GetStreakQuery(userId), cancellationToken);
        return Ok(ApiResponse.Success(result));
    }

    /// <summary>
    /// Performs a daily check-in for the authenticated user.
    /// </summary>
    /// <remarks>
    /// Creates a new streak on the first check-in, throws an error when the user
    /// already checked in today, otherwise increments the streak and cycle day.
    /// Per the API contract, PUT always returns <c>data = null</c>; call
    /// <see cref="GetStreakAsync"/> to read the updated state.
    /// </remarks>
    [HttpPut("checkin")]
    [Authorize]
    [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    public async Task<IActionResult> CheckInAsync(CancellationToken cancellationToken)
    {
        var userId = JwtHelper.GetUserId(HttpContext);

        await mediator.Send(new CheckInCommand(userId), cancellationToken);
        return Ok(ApiResponse.Success());
    }
}
