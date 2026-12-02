import type { ReactNode } from "react";
import { Typography, theme } from "antd";

const { Text } = Typography;

export type HomeStatProps = {
  icon: ReactNode;
  label: string;
  value: ReactNode;
};

export function HomeStat({ icon, label, value }: HomeStatProps) {
  const { token } = theme.useToken();

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: token.marginSM,
        minWidth: 0,
        padding: token.paddingMD,
        border: `1px solid ${token.colorBorderSecondary}`,
        borderRadius: token.borderRadiusLG,
        background: token.colorFillQuaternary,
      }}
    >
      <span style={{ color: token.colorPrimary, fontSize: 20, lineHeight: 1 }}>
        {icon}
      </span>
      <div style={{ minWidth: 0 }}>
        <Text type="secondary" style={{ display: "block", fontSize: 12 }}>
          {label}
        </Text>
        <div style={{ marginTop: 4, fontSize: 18, fontWeight: 600 }}>
          {value}
        </div>
      </div>
    </div>
  );
}
