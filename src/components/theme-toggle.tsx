"use client";

import { useSyncExternalStore } from "react";
import { Menu } from "@base-ui/react/menu";
import { Check, ChevronDown, Moon, Palette, Sun } from "lucide-react";
import {
  DEFAULT_DARK_THEME,
  getIdeTheme,
  IDE_THEMES,
  isIdeThemeId,
  type IdeThemeId,
} from "@/data/themes";

const STORAGE_KEY = "dk-theme";
const LAST_DARK_KEY = "dk-last-dark-theme";
const THEME_EVENT = "dk-theme-change";

function readDocumentTheme(): IdeThemeId {
  if (typeof document === "undefined") {
    return DEFAULT_DARK_THEME;
  }
  const attr = document.documentElement.dataset.theme;
  if (isIdeThemeId(attr)) {
    return attr;
  }
  return document.documentElement.classList.contains("dark")
    ? DEFAULT_DARK_THEME
    : "daylight";
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getServerThemeSnapshot(): IdeThemeId {
  return DEFAULT_DARK_THEME;
}

export function applyIdeTheme(nextId: IdeThemeId): void {
  const theme = getIdeTheme(nextId);
  const root = document.documentElement;

  if (theme.polarity === "dark") {
    root.classList.add("dark");
    try {
      window.localStorage.setItem(LAST_DARK_KEY, theme.id);
    } catch {
      // Ignore storage write failures
    }
  } else {
    root.classList.remove("dark");
  }

  root.dataset.theme = theme.id;

  try {
    window.localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // Ignore storage write failures
  }

  window.dispatchEvent(new Event(THEME_EVENT));
}

function readLastDarkTheme(): IdeThemeId {
  try {
    const saved = window.localStorage.getItem(LAST_DARK_KEY);
    if (isIdeThemeId(saved) && getIdeTheme(saved).polarity === "dark") {
      return saved;
    }
  } catch {
    // Ignore storage read failures
  }
  return DEFAULT_DARK_THEME;
}

export function ThemeToggle() {
  const activeId = useSyncExternalStore(
    subscribeTheme,
    readDocumentTheme,
    getServerThemeSnapshot,
  );
  const activeTheme = getIdeTheme(activeId);

  function handleQuickPolarityToggle() {
    if (activeTheme.polarity === "dark") {
      applyIdeTheme("daylight");
    } else {
      applyIdeTheme(readLastDarkTheme());
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <Menu.Root>
        <Menu.Trigger
          data-testid="theme-picker-trigger"
          aria-label={`Select color theme (current: ${activeTheme.label})`}
          className="tactile-press inline-flex h-8 items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 text-[11px] font-medium text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
        >
          <Palette
            className="size-3.5 shrink-0 text-[var(--accent)]"
            aria-hidden="true"
          />
          <span className="max-w-[96px] truncate font-mono sm:max-w-none">
            {activeTheme.label}
          </span>
          <ChevronDown className="size-3 shrink-0 opacity-70" aria-hidden="true" />
        </Menu.Trigger>

        <Menu.Portal>
          <Menu.Positioner sideOffset={8} align="end" className="z-50">
            <Menu.Popup
              data-testid="theme-picker-menu"
              className="theme-menu-popup w-56 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-1.5 shadow-2xl focus:outline-none"
            >
              <div className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-subtle)]">
                Color Theme
              </div>
              {IDE_THEMES.map((theme) => {
                const selected = theme.id === activeTheme.id;
                return (
                  <Menu.Item
                    key={theme.id}
                    data-testid={`theme-option-${theme.id}`}
                    onClick={() => applyIdeTheme(theme.id)}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-[var(--text-muted)] data-[highlighted]:bg-[var(--surface-elevated)] data-[highlighted]:text-[var(--text)]"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        className="inline-flex shrink-0 items-center gap-0.5 rounded border border-white/10 p-0.5"
                        aria-hidden="true"
                      >
                        {theme.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="size-2.5 rounded-[2px]"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span className="truncate font-mono text-[11px] font-medium text-[var(--text)]">
                        {theme.label}
                      </span>
                    </span>

                    {selected && (
                      <Check
                        className="size-3.5 shrink-0 text-[var(--accent-cyan)]"
                        aria-hidden="true"
                      />
                    )}
                  </Menu.Item>
                );
              })}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>

      <button
        type="button"
        onClick={handleQuickPolarityToggle}
        aria-label={
          activeTheme.polarity === "dark"
            ? "Switch to light theme"
            : "Switch to dark theme"
        }
        data-testid="theme-toggle"
        className="tactile-press inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-cyan)]"
      >
        {activeTheme.polarity === "light" ? (
          <Moon className="size-3.5 text-[var(--accent)]" aria-hidden="true" />
        ) : (
          <Sun className="size-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
