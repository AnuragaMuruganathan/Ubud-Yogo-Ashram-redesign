"use client";

import { useEffect, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Modal-style focus management for an open layer (dialog, mobile menu):
 * makes everything outside `ref` inert, keeps Tab inside, closes on Escape,
 * focuses the first control on open and restores focus on close.
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, onClose: () => void, initialFocus?: string) {
  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    const previous = document.activeElement as HTMLElement | null;

    // inert every top-level sibling branch that doesn't contain the layer
    const inerted: HTMLElement[] = [];
    let node: HTMLElement | null = layer;
    while (node && node !== document.body) {
      const parent: HTMLElement | null = node.parentElement;
      if (!parent) break;
      for (const sib of Array.from(parent.children) as HTMLElement[]) {
        if (sib !== node && !sib.inert && sib.tagName !== "SCRIPT") {
          sib.inert = true;
          inerted.push(sib);
        }
      }
      node = parent;
    }

    const first = (initialFocus && layer.querySelector<HTMLElement>(initialFocus)) || layer.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = Array.from(layer.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const [a, z] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === a) {
        e.preventDefault();
        z.focus();
      } else if (!e.shiftKey && document.activeElement === z) {
        e.preventDefault();
        a.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      inerted.forEach((el) => (el.inert = false));
      previous?.focus();
    };
  }, [ref, onClose, initialFocus]);
}
