import type { ReactNode } from "react";
import { Typography, theme } from "antd";

const { Text } = Typography;

export type StreakStatProps = {
  icon?: ReactNode;
  label: string;
  value: number;
  unit: string;
};

export function StreakStat({ icon, label, value, unit }: StreakStatProps) {
  const { token } = theme.useToken();

  return (
    <div style={{ textAlign: "center" }}>
      <Text
        style={{
          display: "block",
          fontSize: 20,
          fontWeight: 700,
          color: token.colorPrimary,
          lineHeight: 1.2,
          whiteSpace: "nowrap",
        }}
      >
        {value} {unit}
      </Text>
      <Text
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          fontSize: 12,
          color: token.colorText,
        }}
      >
        {icon}
        <span style={{ opacity: 0.8 }}>{label}</span>
      </Text>
    </div>
  );
}
