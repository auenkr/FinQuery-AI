"use client";
import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ModeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      onClick={() => {
        return theme === "light" ? setTheme("dark") : setTheme("light");
      }}
    >
      <div className="flex space-x-1 items-center">
        {theme === "light" ? (
          <>
            <Moon className="h-[2rem] w-[2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 dark:stroke-orange-50" />
            <p>Dark</p>
          </>
        ) : (
          <>
            <Sun className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 dark:stroke-orange-50" />
            <p>Light</p>
          </>
        )}
      </div>
    </button>
  );
}
