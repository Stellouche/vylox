import { useMemo, useSyncExternalStore, useState, useEffect } from "react";
import { products, sizes, type Product } from "../app/catalog";

export const MAX_QUANTITY = 99;

export type Line = {
  id: string;
  size: string;
  color: string;
  quantity: number;
};
type Selection = { bag: Line[]; saved: string[] };
const key = "vylox.shopping.v1";
const empty: Selection = { bag: [], saved: [] };
let memory: string | undefined;

function subscribe(refresh: () => void) {
  window.addEventListener("storage", refresh);
  window.addEventListener(key, refresh);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener(key, refresh);
  };
}

function snapshot() {
  try {
    return memory ?? localStorage.getItem(key);
  } catch {
    return null;
  }
}

function isLine(value: unknown): value is Line {
  if (!value || typeof value !== "object") return false;
  const { id, color, size, quantity } = value as Partial<Line>;
  const product = products.find((p) => p.id === id);
  return (
    !!product &&
    typeof color === "string" &&
    product.colors.includes(color) &&
    typeof size === "string" &&
    sizes.includes(size) &&
    typeof quantity === "number" &&
    Number.isSafeInteger(quantity) &&
    quantity > 0
  );
}

function restore(raw: string | null): Selection {
  if (!raw) return empty;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== "object") return empty;
    const { bag, saved } = data as Partial<Record<keyof Selection, unknown>>;
    const favorites = new Set(Array.isArray(saved) ? saved : []);
    const variants = new Map<string, Line>();
    if (Array.isArray(bag)) {
      for (const entry of bag) {
        if (!isLine(entry)) continue;
        const { id, color, size, quantity } = entry;
        const variant = lineKey(entry);
        const previous = variants.get(variant)?.quantity ?? 0;
        variants.set(variant, {
          id,
          color,
          size,
          quantity: Math.min(MAX_QUANTITY, previous + quantity),
        });
      }
    }
    return {
      saved: products.filter((p) => favorites.has(p.id)).map((p) => p.id),
      bag: Array.from(variants.values()),
    };
  } catch {
    return empty;
  }
}

export function lineKey(line: Omit<Line, "quantity">) {
  return [line.id, line.color, line.size].join("/");
}

export function useShop() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => null);
  const { bag, saved } = useMemo(() => restore(raw), [raw]);
  const [notice, setNotice] = useState<{ message: string } | null>(null);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 2600);
    return () => clearTimeout(timer);
  }, [notice]);

  function commit(change: Partial<Selection>, message?: string) {
    const value = JSON.stringify({ bag, saved, ...change });
    try {
      localStorage.setItem(key, value);
      memory = undefined;
    } catch {
      memory = value;
      message = (message ?? "Bag updated.") + " Saved for this visit only.";
    }
    window.dispatchEvent(new Event(key));
    setNotice(message ? { message } : null);
  }

  function toggle(product: Product) {
    const active = saved.includes(product.id);
    commit(
      {
        saved: active
          ? saved.filter((id) => id !== product.id)
          : [...saved, product.id],
      },
      product.name +
        (active ? " removed from favorites." : " saved to favorites."),
    );
  }

  function remaining(variant: Omit<Line, "quantity">) {
    const existing = bag.find((item) => lineKey(item) === lineKey(variant));
    return MAX_QUANTITY - (existing?.quantity ?? 0);
  }

  function add(line: Line) {
    if (!isLine(line) || line.quantity > remaining(line)) return;
    const existing = bag.find((item) => lineKey(item) === lineKey(line));
    const next = existing
      ? bag.map((item) =>
          item === existing
            ? { ...item, quantity: item.quantity + line.quantity }
            : item,
        )
      : [...bag, line];
    commit(
      { bag: next },
      products.find((p) => p.id === line.id)!.name + " added to bag.",
    );
  }

  function quantity(line: Line, amount: number) {
    if (!Number.isSafeInteger(amount) || amount < 0 || amount > MAX_QUANTITY)
      return;
    if (amount === 0) {
      commit(
        { bag: bag.filter((item) => item !== line) },
        products.find((p) => p.id === line.id)!.name + " removed from bag.",
      );
    } else {
      commit({
        bag: bag.map((item) =>
          item === line ? { ...item, quantity: amount } : item,
        ),
      });
    }
  }

  const lines = bag.map((line) => ({
    line,
    product: products.find((p) => p.id === line.id)!,
  }));
  const count = bag.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce(
    (sum, { product, line }) => sum + product.price * line.quantity,
    0,
  );
  return {
    saved,
    lines,
    count,
    subtotal,
    toggle,
    add,
    remaining,
    quantity,
    notice,
  };
}
export type Shop = ReturnType<typeof useShop>;
