import { Progress, Typography, theme } from "antd";
import { BUDGET } from "../types/part";

const { Text } = Typography;

interface BudgetBarProps {
  total: number;
  remaining: number;
}

function BudgetBar({ total, remaining }: Readonly<BudgetBarProps>) {
  const { token } = theme.useToken();
  const percent = Math.min(100, Math.round((total / BUDGET) * 100));

  let strokeColor: string;

  if (percent >= 100) {
    strokeColor = token.colorError;
  } else if (percent >= 80) {
    strokeColor = token.colorWarning;
  } else {
    strokeColor = token.colorPrimary;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1" aria-live="polite">
        <Text style={{ color: token.colorTextSecondary }}>
          ${total} <Text type="secondary">used</Text>
        </Text>
        <Text style={{ color: token.colorTextSecondary }}>
          ${remaining} <Text type="secondary">left</Text>
        </Text>
      </div>
      <Progress
        aria-hidden
        percent={percent}
        strokeColor={strokeColor}
        showInfo={false}
        size={{ height: 12 }}
      />
      <Text type="secondary" style={{ fontSize: 12 }}>
        Budget: ${BUDGET}
      </Text>
    </div>
  );
}

export default BudgetBar;
