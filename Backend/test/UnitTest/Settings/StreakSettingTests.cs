using FluentAssertions;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;
using MyTarotReader.Application.Settings;
using Xunit;

namespace MyTarotReader.UnitTest.Settings;

public class StreakSettingTests
{
    [Fact]
    public void Bind_ConfigurationRewards_DoesNotAppendToDefaultRewards()
    {
        // Arrange
        var config = new ConfigurationBuilder()
            .AddInMemoryCollection(
                new Dictionary<string, string?>
                {
                    ["Streak:DailyCheckInRewards:0"] = "1",
                    ["Streak:DailyCheckInRewards:1"] = "1",
                    ["Streak:DailyCheckInRewards:2"] = "1",
                    ["Streak:DailyCheckInRewards:3"] = "1",
                    ["Streak:DailyCheckInRewards:4"] = "2",
                    ["Streak:DailyCheckInRewards:5"] = "2",
                    ["Streak:DailyCheckInRewards:6"] = "3",
                }
            )
            .Build();

        var services = new ServiceCollection();
        services.AddOptions<StreakSetting>().Bind(config.GetSection("Streak"));

        using var provider = services.BuildServiceProvider();

        // Act
        var setting = provider.GetRequiredService<IOptions<StreakSetting>>().Value;

        // Assert
        setting.DailyCheckInRewards.Should().Equal(1, 1, 1, 1, 2, 2, 3);
    }
}
