"use client";

import {
  useCallback,
  useRef,
  useSyncExternalStore,
  type Dispatch,
  type SetStateAction,
} from "react";

/**
 * Hydration-safe localStorage state built on `useSyncExternalStore`.
 *
 * During SSR and the first client render the server snapshot (`initialValue`)
 * is used, so the markup matches and there is no hydration mismatch. After
 * hydration the store re-reads the real localStorage value. Writes notify
 * subscribers in this tab (custom event) and the `storage` event keeps other
 * tabs in sync. `mounted` flips to true only on the client, letting callers
 * render a skeleton until real data is available.
 */

// Cache parsed values so getSnapshot returns a referentially-stable result —
// useSyncExternalStore loops forever if the snapshot identity changes each call.
const parsedCache = new Map<string, { raw: string | null; value: unknown }>();

function readSnapshot<T>(key: string, initialValue: T): T {
  const raw = window.localStorage.getItem(key);
  const cached = parsedCache.get(key);
  if (cached && cached.raw === raw) return cached.value as T;

  let value: T;
  try {
    value = raw === null ? initialValue : (JSON.parse(raw) as T);
  } catch (err) {
    console.error(`useLocalStorage: failed to parse "${key}"`, err);
    value = initialValue;
  }
  parsedCache.set(key, { raw, value });
  return value;
}

const eventName = (key: string) => `local-storage:${key}`;

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): { value: T; setValue: Dispatch<SetStateAction<T>>; mounted: boolean } {
  // Keep the initial value stable for the lifetime of the hook.
  const initialRef = useRef(initialValue);

  const subscribe = useCallback(
    (onChange: () => void) => {
      window.addEventListener(eventName(key), onChange);
      window.addEventListener("storage", onChange); // other tabs
      return () => {
        window.removeEventListener(eventName(key), onChange);
        window.removeEventListener("storage", onChange);
      };
    },
    [key],
  );

  const value = useSyncExternalStore(
    subscribe,
    () => readSnapshot(key, initialRef.current),
    () => initialRef.current,
  );

  // True only after hydration on the client. Server snapshot is false.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const setValue = useCallback<Dispatch<SetStateAction<T>>>(
    (action) => {
      const current = readSnapshot(key, initialRef.current);
      const next =
        typeof action === "function"
          ? (action as (prev: T) => T)(current)
          : action;
      try {
        const raw = JSON.stringify(next);
        window.localStorage.setItem(key, raw);
        parsedCache.set(key, { raw, value: next });
        window.dispatchEvent(new Event(eventName(key)));
      } catch (err) {
        console.error(`useLocalStorage: failed to write "${key}"`, err);
      }
    },
    [key],
  );

  return { value, setValue, mounted };
}
