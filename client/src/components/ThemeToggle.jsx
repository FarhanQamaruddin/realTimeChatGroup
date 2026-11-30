import React, { useState } from "react";
import { SunIcon, MoonIcon } from "./icons";
import { isDarkMode, setDarkMode } from "../utils/theme";

const ThemeToggle = ({ className = "" }) => {
  const [dark, setDark] = useState(isDarkMode);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    setDarkMode(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className={`btn-icon ${className}`}
    >
      {dark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
};

export default ThemeToggle;
