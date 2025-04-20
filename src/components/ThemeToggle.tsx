"use client";
import { useTheme } from "next-themes";
import MoonIcon from "public/icons/moon-icon.svg";
import SunIcon from "public/icons/sun-icon.svg";
import Button from "./Button";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="secondary"
      className="w-fit p-3"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {theme === "dark" ? <MoonIcon /> : <SunIcon />}
    </Button>
  );
}
