import { useThemeStore } from "@/store/useThemeStore.ts";

export const initTheme = () => {
  const { theme, setTheme } = useThemeStore.getState();
  setTheme(theme);
  console.log("theme:", theme);
};
