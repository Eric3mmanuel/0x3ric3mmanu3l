"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <button className="btn btn-secondary" aria-label="Toggle theme"><Sun size={17}/></button>;
  const dark = theme === "dark";
  return <button onClick={() => setTheme(dark ? "light" : "dark")} className="btn btn-secondary" aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title="Toggle theme">
    {dark ? <Sun size={17}/> : <Moon size={17}/>}
  </button>;
}