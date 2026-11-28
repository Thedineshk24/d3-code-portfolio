"use client";

import { useCallback, useRef } from "react";

interface UseDrawerDragOptions {
  readonly axis: "x" | "y";
  readonly dismissDirection: 1 | -1;
  readonly onDismiss: () => void;
  readonly dismissThresholdPx?: number;
  readonly velocityThreshold?: number;
}

/**
 * Adds interruptible 1:1 pointer-capture drag dismissal with boundary damping,
 * multi-touch protection, and velocity detection (> 0.11 px/ms).
 */
export function useDrawerDrag<T extends HTMLElement>({
  axis,
  dismissDirection,
  onDismiss,
  dismissThresholdPx = 110,
  velocityThreshold = 0.11,
}: UseDrawerDragOptions) {
  const elementRef = useRef<T | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const startCoordRef = useRef(0);
  const startTimeRef = useRef(0);
  const currentOffsetRef = useRef(0);

  const resetTransform = useCallback(() => {
    const el = elementRef.current;
    if (!el) {
      return;
    }
    el.style.transition = "";
    el.style.transform = "";
  }, []);

  const applyDampedOffset = useCallback(
    (rawDelta: number) => {
      const signedTowardDismiss = rawDelta * dismissDirection;
      let visualOffset: number;

      if (signedTowardDismiss >= 0) {
        visualOffset = rawDelta;
      } else {
        // Rising friction when pulling past the closed edge boundary
        const past = Math.abs(rawDelta);
        visualOffset = (past / (1 + past * 0.04)) * -dismissDirection;
      }

      currentOffsetRef.current = visualOffset;
      const el = elementRef.current;
      if (el) {
        el.style.transform =
          axis === "y"
            ? `translateY(${visualOffset}px)`
            : `translateX(${visualOffset}px)`;
      }
    },
    [axis, dismissDirection],
  );

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (activePointerIdRef.current !== null) {
        return;
      }
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      const target = event.target as HTMLElement | null;
      if (target?.closest("button, a, input, textarea, select")) {
        return;
      }

      const el = elementRef.current;
      if (!el) {
        return;
      }

      activePointerIdRef.current = event.pointerId;
      startCoordRef.current = axis === "y" ? event.clientY : event.clientX;
      startTimeRef.current = performance.now();
      currentOffsetRef.current = 0;
      el.style.transition = "none";
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failure on synthetic events
      }
    },
    [axis],
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (activePointerIdRef.current !== event.pointerId) {
        return;
      }
      const coord = axis === "y" ? event.clientY : event.clientX;
      applyDampedOffset(coord - startCoordRef.current);
    },
    [applyDampedOffset, axis],
  );

  const finishDrag = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (activePointerIdRef.current !== event.pointerId) {
        return;
      }
      activePointerIdRef.current = null;

      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore release errors
      }

      const coord = axis === "y" ? event.clientY : event.clientX;
      const rawDelta = coord - startCoordRef.current;
      const signed = rawDelta * dismissDirection;
      const elapsed = Math.max(1, performance.now() - startTimeRef.current);
      const velocity = Math.abs(rawDelta) / elapsed;

      if (
        signed > 16 &&
        (signed >= dismissThresholdPx || velocity > velocityThreshold)
      ) {
        resetTransform();
        onDismiss();
        return;
      }

      const el = elementRef.current;
      if (el) {
        el.style.transition = "transform 220ms var(--ease-drawer)";
        el.style.transform =
          axis === "y" ? "translateY(0px)" : "translateX(0px)";
        window.setTimeout(() => {
          if (elementRef.current && activePointerIdRef.current === null) {
            elementRef.current.style.transition = "";
            elementRef.current.style.transform = "";
          }
        }, 230);
      }
    },
    [axis, dismissDirection, dismissThresholdPx, onDismiss, resetTransform, velocityThreshold],
  );

  return {
    elementRef,
    dragHandleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finishDrag,
      onPointerCancel: finishDrag,
    },
  };
}
