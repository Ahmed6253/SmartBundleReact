import type { KeyboardEvent, Ref } from "react";
import { Card, Tag, Tooltip, Typography, theme } from "antd";
import {
  CheckCircleFilled,
  StopOutlined,
  WarningFilled,
} from "@ant-design/icons";
import { BUDGET, type Part } from "../types/part";

const { Text } = Typography;

interface PartCardProps {
  part: Part;
  selected: boolean;
  incompatible: boolean;
  overBudget: boolean;
  conflictName?: string;
  tabIndex: number;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onSelect: (part: Part) => void;
  ref?: Ref<HTMLButtonElement>;
}

function PartCard({
  part,
  selected,
  incompatible,
  overBudget,
  conflictName,
  tabIndex,
  onKeyDown,
  onSelect,
  ref,
}: Readonly<PartCardProps>) {
  const { token } = theme.useToken();

  let stateLabel = "";
  if (incompatible) {
    stateLabel = conflictName
      ? `, unavailable, incompatible with your ${conflictName}`
      : ", unavailable, incompatible with your current build";
  } else if (overBudget) {
    stateLabel = `, over budget, selecting would exceed your $${BUDGET} budget`;
  }
  const ariaLabel = `${part.name}, $${part.price}${stateLabel}`;

  const activate = () => {
    if (incompatible) return;
    onSelect(part);
  };

  const control = (
    <button
      ref={ref}
      type="button"
      role="radio"
      tabIndex={tabIndex}
      aria-checked={selected}
      aria-disabled={incompatible || undefined}
      aria-label={ariaLabel}
      onClick={activate}
      onKeyDown={onKeyDown}
      className="block w-full text-left rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#3DBBA2]"
      style={{
        border: "none",
        background: "transparent",
        padding: 0,
        cursor: incompatible ? "not-allowed" : "pointer",
      }}
    >
      <Card
        hoverable={!incompatible}
        style={{
          opacity: incompatible ? 0.55 : 1,
          borderColor: selected ? token.colorPrimary : token.colorBorderSecondary,
          borderWidth: selected ? 2 : 1,
          background: selected ? token.colorPrimaryBg : token.colorBgContainer,
          transition: "all 0.2s ease",
        }}
        styles={{ body: { padding: 16 } }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <Text strong style={{ color: token.colorTextSecondary }}>
              {part.name}
            </Text>
            <Text style={{ color: token.colorPrimary, fontWeight: 600 }}>
              ${part.price}
            </Text>
          </div>

          <div className="flex items-center gap-2">
            {overBudget && !incompatible && !selected && (
              <Tag icon={<WarningFilled aria-hidden />} color="error">
                Over budget
              </Tag>
            )}
            {incompatible && (
              <StopOutlined
                aria-hidden
                style={{ color: token.colorTextQuaternary }}
              />
            )}
            {selected && (
              <CheckCircleFilled
                aria-hidden
                style={{ color: token.colorPrimary, fontSize: 20 }}
              />
            )}
          </div>
        </div>
      </Card>
    </button>
  );

  if (incompatible && conflictName) {
    return (
      <Tooltip title={`Incompatible with your ${conflictName}`}>{control}</Tooltip>
    );
  }

  return control;
}

export default PartCard;
