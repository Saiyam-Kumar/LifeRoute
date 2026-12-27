import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const KEY = "liferoute-theme";
const EVENT = "liferoute-theme-change";

const currentTheme = () =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "light" ? "#f4f5f8" : "#090a0f";

  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // storage can be blocked; the theme still applies for this visit
  }

  window.dispatchEvent(new Event(EVENT));
}

export default function ThemeToggle({ label = false, stacked = false, className = "" }) {
  const [theme, setState] = useState(currentTheme);

  // keeps every toggle on screen in step
  useEffect(() => {
    const sync = () => setState(currentTheme());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const next = theme === "light" ? "dark" : "light";
  const Icon = theme === "light" ? Moon : Sun;
  const text = next === "light" ? "Light view" : "Dark view";

  const layout = stacked
    ? "h-16 flex-col gap-1 text-[11px]"
    : "h-11 min-w-11 gap-2 rounded-xl border border-white/10 px-3 text-sm";

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      aria-label={`Switch to ${next} view`}
      className={`flex items-center justify-center text-white/60 transition hover:text-white ${layout} ${className}`}
    >
      <Icon size={stacked ? 20 : 18} />
      {(label || stacked) && <span>{stacked ? (next === "light" ? "Light" : "Dark") : text}</span>}
    </button>
  );
}
