import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/ThemeProvider";

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
      <button
        type="button"
        onClick={() => setTheme("light")}
        aria-label="Aktifkan light mode"
        aria-pressed={theme === "light"}
        title="Light mode"
        className={`inline-flex size-8 items-center justify-center rounded-md transition-colors ${
          theme === "light"
            ? "bg-primary text-primary-foreground"
            : "text-muted hover:bg-surface-hover hover:text-foreground"
        }`}
      >
        <Sun size={18} strokeWidth={2} />
      </button>

      <button
        type="button"
        onClick={() => setTheme("dark")}
        aria-label="Aktifkan dark mode"
        aria-pressed={isDark}
        title="Dark mode"
        className={`inline-flex size-8 items-center justify-center rounded-md transition-colors ${
          isDark
            ? "bg-primary text-primary-foreground"
            : "text-muted hover:bg-surface-hover hover:text-foreground"
        }`}
      >
        <Moon size={18} strokeWidth={2} />
      </button>
    </div>
  );
}