namespace MyTarotReader.Application.Settings;

/// <summary>
/// Configuration for the daily streak check-in.
/// Bound from the <c>Streak</c> appsettings section.
/// </summary>
public class StreakSetting
{
    /// <summary>
    /// White coins rewarded per consecutive check-in day. The number of entries defines
    /// the cycle length; rewards are indexed by <c>(CycleDay - 1) % Count</c>.
    /// </summary>
    public List<int> DailyCheckInRewards { get; set; } = [];
}