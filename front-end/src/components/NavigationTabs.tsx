import { Tabs, theme } from "antd";
import { CheckCircleFilled } from "@ant-design/icons";
import type { Catalog } from "../hooks/useCatalog";
import type { BundleSelection } from "../hooks/useBundleSelection";
import type { BundleActions } from "../hooks/useBundleActions";
import CategoryParts from "./CategoryParts";

type NavigationTabsProps = Pick<Catalog, "categories" | "partsByCategory"> &
  Pick<
    BundleSelection,
    | "selected"
    | "isSelected"
    | "isIncompatible"
    | "wouldExceedBudget"
    | "getConflict"
  > & { onSelect: BundleActions["select"] };

function NavigationTabs({
  categories,
  partsByCategory,
  selected,
  isSelected,
  isIncompatible,
  wouldExceedBudget,
  getConflict,
  onSelect,
}: Readonly<NavigationTabsProps>) {
  const { token } = theme.useToken();

  const items = categories.map((category) => ({
    key: category,
    label: (
      <span className="flex items-center gap-1.5">
        {category}
        {selected[category] && (
          <>
            <CheckCircleFilled aria-hidden style={{ color: token.colorPrimary }} />
            <span className="sr-only">selected</span>
          </>
        )}
      </span>
    ),
    children: (
      <CategoryParts
        category={category}
        parts={partsByCategory.get(category) ?? []}
        isSelected={isSelected}
        isIncompatible={isIncompatible}
        wouldExceedBudget={wouldExceedBudget}
        getConflict={getConflict}
        onSelect={onSelect}
      />
    ),
  }));

  return <Tabs items={items} />;
}

export default NavigationTabs;
