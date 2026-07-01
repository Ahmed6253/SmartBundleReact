import {
  Button,
  Card,
  Divider,
  Empty,
  Space,
  Tooltip,
  Typography,
  theme,
} from "antd";
import {
  ClearOutlined,
  DeleteOutlined,
  RedoOutlined,
  ShoppingCartOutlined,
  UndoOutlined,
} from "@ant-design/icons";
import type { BundleSelection } from "../hooks/useBundleSelection";
import type { BundleActions } from "../hooks/useBundleActions";
import type { BundleHistory } from "../hooks/useBundleHistory";
import BudgetBar from "./BudgetBar";

const { Text, Title } = Typography;

type BuildSummaryProps = Pick<
  BundleSelection,
  "selectedParts" | "total" | "remaining"
> & {
  onRemove: BundleActions["remove"];
  onReset: BundleActions["reset"];
  onUndo: BundleHistory["undo"];
  onRedo: BundleHistory["redo"];
  canUndo: BundleHistory["canUndo"];
  canRedo: BundleHistory["canRedo"];
};

function BuildSummary({
  selectedParts,
  total,
  remaining,
  onRemove,
  onReset,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: Readonly<BuildSummaryProps>) {
  const { token } = theme.useToken();

  return (
    <Card
      variant="borderless"
      title={
        <span className="flex items-center gap-2">
          <ShoppingCartOutlined /> Your Build
        </span>
      }
      extra={
        <Space size="small">
          <Tooltip title="Undo">
            <Button
              type="text"
              size="small"
              icon={<UndoOutlined aria-hidden />}
              disabled={!canUndo}
              onClick={onUndo}
              aria-label="Undo"
            />
          </Tooltip>
          <Tooltip title="Redo">
            <Button
              type="text"
              size="small"
              icon={<RedoOutlined aria-hidden />}
              disabled={!canRedo}
              onClick={onRedo}
              aria-label="Redo"
            />
          </Tooltip>
          <Tooltip title="Clear All">
            <Button
              disabled={selectedParts.length === 0}
              type="text"
              size="small"
              aria-label="Clear All"
              onClick={onReset}
              icon={<ClearOutlined aria-hidden />}
            />
          </Tooltip>
        </Space>
      }
      styles={{
        header: {
          borderBottom: "none",
        },
      }}
    >
      {selectedParts.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description="No parts selected yet"
        />
      ) : (
        <ul className="flex flex-col gap-3" aria-label="Selected parts">
          {selectedParts.map((part) => (
            <li
              key={part.id}
              className="flex items-center justify-between gap-2"
            >
              <div className="flex flex-col">
                <Text style={{ color: token.colorTextSecondary }}>
                  {part.name}
                </Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  {part.category}
                </Text>
              </div>
              <div className="flex items-center gap-2">
                <Text strong style={{ color: token.colorPrimary }}>
                  ${part.price}
                </Text>
                <Button
                  type="text"
                  size="small"
                  danger
                  icon={<DeleteOutlined aria-hidden />}
                  onClick={() => onRemove(part.id)}
                  aria-label={`Remove ${part.name}`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}

      <Divider
        style={{ margin: "16px 0", backgroundColor: token.colorPrimary }}
      />

      <div className="flex items-center justify-between mb-3">
        <Title level={5} style={{ margin: 0, color: token.colorTextSecondary }}>
          Total
        </Title>
        <Title level={4} style={{ margin: 0, color: token.colorPrimary }}>
          ${total}
        </Title>
      </div>

      <BudgetBar total={total} remaining={remaining} />
    </Card>
  );
}

export default BuildSummary;
