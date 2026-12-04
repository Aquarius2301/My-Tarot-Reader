import { Progress, theme } from "antd";
import { useTranslation } from "react-i18next";

export type StreakCycleProps = {
  cycleDay: number;
  cycleLength: number;
};

export function StreakCycle({ cycleDay, cycleLength }: StreakCycleProps) {
  const { t } = useTranslation();
  const { token } = theme.useToken();

  const percent = Math.min(100, Math.max(0, (cycleDay / cycleLength) * 100));

  return (
    <div style={{ flexShrink: 0, textAlign: "center" }}>
      <Progress
        type="circle"
        percent={percent}
        size={116}
        strokeWidth={8}
        strokeColor={token.colorPrimary}
        railColor={token.colorFillSecondary}
        format={() => (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              whiteSpace: "nowrap",
              lineHeight: 1.15,
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 24,
                  fontWeight: 700,
                  color: token.colorText,
                }}
              >
                {cycleDay}
              </span>
              <span style={{ fontSize: 14, color: token.colorTextSecondary }}>
                /{cycleLength}
              </span>
            </div>
            <span
              style={{
                marginTop: 2,
                fontSize: 11,
                fontWeight: 600,
                color: token.colorPrimary,
              }}
            >
              {t("page.home.streakCycle")}
            </span>
          </div>
        )}
      />
    </div>
  );
}
