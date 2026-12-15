"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Loader from "@/components/common/Loader";
import MySelection from "@/components/common/Selection";

// FIXME: MAKE USEMOUNTED() HELPER HOOK
function ChangeThemeSelection() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Loader />;
  }

  const systemLabel = `System (${systemTheme})`;
  const AVAILABLE_THEMES = ["Light", "Dark", systemLabel];

  const selectedLabel =
    theme === "light" ? "Light" : theme === "dark" ? "Dark" : systemLabel;

  const handleThemeChange = (selected: string) => {
    if (selected === "Light") setTheme("light");
    else if (selected === "Dark") setTheme("dark");
    else setTheme("system");
  };

  return (
    <MySelection
      placeholder="Theme"
      selectionItems={AVAILABLE_THEMES}
      onValueChange={handleThemeChange}
      value={selectedLabel}
    />
  );
}

export default ChangeThemeSelection;
