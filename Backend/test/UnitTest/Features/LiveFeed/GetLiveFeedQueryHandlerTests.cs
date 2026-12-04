using FluentAssertions;
using MyTarotReader.Application.Features.LiveFeed;
using MyTarotReader.Domain.Enums;
using MyTarotReader.Infrastructure.Persistence;
using MyTarotReader.UnitTest.Common;
using Xunit;
using AIDeepTarotReadingEntity = MyTarotReader.Domain.Entities.AIDeepTarotReading;
using AITarotReadingEntity = MyTarotReader.Domain.Entities.AITarotReading;
using TarotReadingEntity = MyTarotReader.Domain.Entities.TarotReading;

namespace MyTarotReader.UnitTest.Features.LiveFeed;

public class GetLiveFeedQueryHandlerTests
{
    private static GetLiveFeedQueryHandler CreateSut(AppDbContext db) => new(db);

    [Fact]
    public async Task GetLiveFeed_MergesSourcesAndOrdersByNewestFirst()
    {
        // Arrange
        var db = TestDbContextFactory.Create();
        var userId = Guid.NewGuid();
        var baseTime = new DateTimeOffset(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
        db.TarotReadings.Add(
            new TarotReadingEntity
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                CardCode = "maj-00",
                IsReversed = false,
                CreatedAt = baseTime.AddMinutes(-10),
            }
        );
        db.AITarotReadings.Add(
            new AITarotReadingEntity
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                Title = "Love reading",
                QuestionType = "love",
                CardCount = 3,
                CreatedAt = baseTime.AddMinutes(-5),
            }
        );
        db.AIDeepTarotReadings.Add(
            new AIDeepTarotReadingEntity
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                Topic = DeepTarotTopic.Crossroads,
                Title = "Crossroads",
                CreatedAt = baseTime,
            }
        );
        await db.SaveChangesAsync();
        var sut = CreateSut(db);

        // Act
        var result = await sut.Handle(new GetLiveFeedQuery(), CancellationToken.None);

        // Assert
        result.Items.Should().HaveCount(3);
        result.Items.Select(x => x.ActivityType).Should().Equal(
            "ai_deep_tarot",
            "ai_tarot",
            "tarot_draw"
        );
        result.Items[0].DeepTopic.Should().Be(DeepTarotTopic.Crossroads);
        result.Items[0].CardCode.Should().BeNull();
        result.Items[1].CardCode.Should().BeNull();
        result.Items[2].CardCode.Should().Be("maj-00");
        result.Items[2].IsReversed.Should().BeFalse();
    }

    [Fact]
    public async Task GetLiveFeed_Limit_ReturnsOnlyNewestItems()
    {
        // Arrange
        var db = TestDbContextFactory.Create();
        var userId = Guid.NewGuid();
        var baseTime = new DateTimeOffset(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
        for (var i = 0; i < 5; i++)
        {
            db.TarotReadings.Add(
                new TarotReadingEntity
                {
                    Id = Guid.NewGuid(),
                    UserId = userId,
                    CardCode = "maj-00",
                    IsReversed = false,
                    CreatedAt = baseTime.AddMinutes(-i),
                }
            );
        }
        await db.SaveChangesAsync();
        var sut = CreateSut(db);

        // Act
        var result = await sut.Handle(new GetLiveFeedQuery(2), CancellationToken.None);

        // Assert
        result.Items.Should().HaveCount(2);
        result.Items.Should().BeInDescendingOrder(x => x.CreatedAt);
    }

    [Fact]
    public async Task GetLiveFeed_ExcludesSoftDeletedItems()
    {
        // Arrange
        var db = TestDbContextFactory.Create();
        var userId = Guid.NewGuid();
        var now = new DateTimeOffset(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
        db.TarotReadings.Add(
            new TarotReadingEntity
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                CardCode = "maj-00",
                IsReversed = false,
                CreatedAt = now,
                DeletedAt = now,
            }
        );
        await db.SaveChangesAsync();
        var sut = CreateSut(db);

        // Act
        var result = await sut.Handle(new GetLiveFeedQuery(), CancellationToken.None);

        // Assert
        result.Items.Should().BeEmpty();
    }

    [Fact]
    public async Task GetLiveFeed_ItemsContainOnlyAnonymousFields()
    {
        // Arrange
        var db = TestDbContextFactory.Create();
        var userId = Guid.NewGuid();
        var now = new DateTimeOffset(2026, 12, 1, 10, 0, 0, TimeSpan.Zero);
        db.AITarotReadings.Add(
            new AITarotReadingEntity
            {
                Id = Guid.NewGuid(),
                UserId = userId,
                Title = "Love reading",
                QuestionType = "love",
                AnswerSummary = "Secret summary",
                Answer = "Secret answer",
                CardCount = 3,
                CreatedAt = now,
            }
        );
        await db.SaveChangesAsync();
        var sut = CreateSut(db);

        // Act
        var result = await sut.Handle(new GetLiveFeedQuery(), CancellationToken.None);

        // Assert
        result.Items.Should().ContainSingle();
        var item = result.Items[0];
        item.ActivityType.Should().Be("ai_tarot");
        item.CreatedAt.Should().Be(now);
        item.CardCode.Should().BeNull();
        item.IsReversed.Should().BeNull();
        item.DeepTopic.Should().BeNull();
        item.Should().BeOfType<GetLiveFeedItem>();
    }
}
