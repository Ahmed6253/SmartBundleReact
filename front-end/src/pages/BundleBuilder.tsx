import { Alert, Col, Row, Spin } from "antd";
import { useParts } from "../hooks/useParts";
import { useCatalog } from "../hooks/useCatalog";
import { useBundleSelection } from "../hooks/useBundleSelection";
import { useBundleActions } from "../hooks/useBundleActions";
import { useBundleHistory } from "../hooks/useBundleHistory";
import NavigationTabs from "../components/NavigationTabs";
import BuildSummary from "../components/BuildSummary";

function BundleBuilder() {
  const { parts, loading, error } = useParts();
  const catalog = useCatalog(parts);
  const selection = useBundleSelection(catalog);
  const actions = useBundleActions(selection);
  const history = useBundleHistory();

  if (loading) {
    return (
      <div className="flex justify-center py-24">
        <Spin size="large" aria-label="Loading parts" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert
        type="error"
        showIcon
        title="Failed to load parts"
        description={error}
      />
    );
  }

  return (
    <main aria-label="Smart Bundle Builder">
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={15}>
          <NavigationTabs
            categories={catalog.categories}
            partsByCategory={catalog.partsByCategory}
            selected={selection.selected}
            isSelected={selection.isSelected}
            isIncompatible={selection.isIncompatible}
            wouldExceedBudget={selection.wouldExceedBudget}
            getConflict={selection.getConflict}
            onSelect={actions.select}
          />
        </Col>
        <Col xs={24} lg={9}>
          <div className="lg:sticky lg:top-4">
            <BuildSummary
              selectedParts={selection.selectedParts}
              total={selection.total}
              remaining={selection.remaining}
              onRemove={actions.remove}
              onReset={actions.reset}
              onUndo={history.undo}
              onRedo={history.redo}
              canUndo={history.canUndo}
              canRedo={history.canRedo}
            />
          </div>
        </Col>
      </Row>
    </main>
  );
}

export default BundleBuilder;
