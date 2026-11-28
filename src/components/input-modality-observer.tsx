"use client";

import { useEffect } from "react";

const KEYBOARD_KEYS = new Set([
  "Tab",
  "Enter",
  " ",
  "Escape",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "Home",
  "End",
  "PageUp",
  "PageDown",
]);

const MODIFIER_ONLY_KEYS = new Set(["Meta", "Control", "Alt", "Shift"]);

/**
 * Tracks whether the latest user action came from keyboard or pointer
 * so keyboard-initiated UI transitions skip animation delay.
 */
export function InputModalityObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.input = "pointer";

    function onKeyDown(event: KeyboardEvent) {
      const isModifiedShortcut =
        (event.metaKey || event.ctrlKey || event.altKey) &&
        !MODIFIER_ONLY_KEYS.has(event.key);
      if (KEYBOARD_KEYS.has(event.key) || isModifiedShortcut) {
        root.dataset.input = "keyboard";
      }
    }

    function onPointerDown() {
      root.dataset.input = "pointer";
    }

    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("pointerdown", onPointerDown, true);

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, []);

  return null;
}
