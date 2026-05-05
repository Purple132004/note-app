import { SunIcon, MoonStarIcon } from "lucide-react-native";

import { useUniwind, Uniwind } from "uniwind";
import { Button } from "./button";

const THEME_ICONS = {
  light: SunIcon,
  dark: MoonStarIcon,
};

export function ThemeToggle() {
  const { theme } = useUniwind();

  function toggleTheme() {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    Uniwind.setTheme(newTheme);
  }

  const IconComponent = THEME_ICONS[theme ?? 'light'];

  return (
    <Button
      onPressIn={toggleTheme}
      size="icon"
      variant="ghost"
      className="ios:size-9 web:mx-4 rounded-full">
      <IconComponent className="size-5" />
    </Button>
  );
}