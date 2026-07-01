import { ConfigProvider } from "antd";
import { lightTheme, darkTheme } from "./theme/theme.ts";
import { useThemeStore } from "./stores/themeStore";
import Layout from "./Layouts/Layout.tsx";

function App() {
  const isDark = useThemeStore((s) => s.isDark);
  return (
    <ConfigProvider theme={isDark ? darkTheme : lightTheme}>
      <Layout />
    </ConfigProvider>
  );
}

export default App;
