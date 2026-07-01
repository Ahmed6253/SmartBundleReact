import AppHeader from "../components/AppHeader";
import BundleBuilder from "../pages/BundleBuilder";
import { theme } from "antd";

function Layout() {
  const { token } = theme.useToken();
  return (
    <div
      style={{
        background: token.colorBgLayout,
        color: token.colorText,
        fontSize: token.fontSize,
        minHeight: "100vh",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 pb-12 space-y-3">
        <AppHeader />
        <BundleBuilder />
      </div>
    </div>
  );
}

export default Layout;
