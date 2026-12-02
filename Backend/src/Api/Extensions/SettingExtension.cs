using MyTarotReader.Application.Settings;

namespace MyTarotReader.Api.Extensions;

/// <summary>
/// Binds strongly-typed settings classes to their corresponding configuration sections.
/// </summary>
public static class SettingExtension
{
    /// <summary>
    /// Registers <see cref="IOptions{TOptions}"/> bindings for Jwt, Google,
    /// TokenCleanup, Wallet, Email, Streak, DevAuth and PayOs settings.
    /// </summary>
    /// <param name="services">The service collection to configure.</param>
    /// <param name="configuration">The application configuration.</param>
    public static void AddSettings(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<JwtSetting>(configuration.GetSection("Jwt"));
        services.Configure<GoogleSetting>(configuration.GetSection("Google"));
        services.Configure<GeminiSetting>(configuration.GetSection("Gemini"));
        services.Configure<TokenCleanupSetting>(configuration.GetSection("TokenCleanup"));
        services.Configure<WalletSetting>(configuration.GetSection("Wallet"));
        services
            .AddOptions<StreakSetting>()
            .Bind(configuration.GetSection("Streak"))
            .Validate(
                setting => setting.DailyCheckInRewards.Count > 0,
                "Streak:DailyCheckInRewards must contain at least one reward."
            )
            .ValidateOnStart();
        services.Configure<EmailSetting>(configuration.GetSection("Email"));
        services.Configure<DevAuthSetting>(configuration.GetSection("DevAuth"));
        services.Configure<PayOsSetting>(configuration.GetSection("PayOs"));
    }
}
