import { theme, type ThemeConfig } from "antd";

export const lightTheme: ThemeConfig = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: "#288572",
    colorBgLayout: "#ffffff",
    colorText: "#288572",
    colorTextSecondary: "#0d1413",
    colorPrimaryBg: "#abd9d0",
    colorBgContainer: "#d7fcf3",
  },
};

export const darkTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  token: {
    colorPrimary: "#3DBBA2",
    colorBgBase: "#0f172a",
    colorTextBase: "#f8fafc",
    colorBorder: "#334155",
  },
};
