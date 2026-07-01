import { Switch } from "antd";
import logo from "../../public/axisLogo.png";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { useThemeStore } from "../stores/themeStore";

function AppHeader() {
  const isDark = useThemeStore((s) => s.isDark);
  const toggle = useThemeStore((s) => s.toggle);
  return (
    <header className="flex items-center justify-between -ml-1.5 pt-4">
      <div className="flex items-center gap-2">
        <img className="w-15" src={logo} alt="axis logo" />
        <span className="text-2xl font-bold">Smart Builder</span>
      </div>
      <Switch
        aria-label="switch to dark"
        checked={isDark}
        onChange={toggle}
        checkedChildren={<MoonOutlined aria-hidden />}
        unCheckedChildren={<SunOutlined aria-hidden />}
      />
    </header>
  );
}

export default AppHeader;
