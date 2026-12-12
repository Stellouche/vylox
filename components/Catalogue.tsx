import { Heart, Search, X } from "lucide-react";
import { activities, products, matches } from "../app/catalog";
import { Favorite, type Panel } from "./Shop";
import type { Shop } from "./useShop";
import Image from "next/image";
import { useRef } from "react";

export const initialFilters = {
  group: "All",
  activity: "",
  query: "",
  sort: "",
  saved: false,
};
type Filters = typeof initialFilters;

export function Catalogue({
  filters,
  change,
  shop,
  open,
}: {
  filters: Filters;
  change: (filters: Filters) => void;
  shop: Shop;
  open: (panel: Panel) => void;
}) {
  const { group, activity, query, sort, saved } = filters;
  const savedButton = useRef<HTMLButtonElement>(null);
  const items = products.filter(
    (p) =>
      (group === "All" || p.group === group) &&
      (!activity || p.uses.includes(activity)) &&
      (!saved || shop.saved.includes(p.id)) &&
      matches(p, query),
  );
  if (sort)
    items.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  const update = (patch: Partial<Filters>) => change({ ...filters, ...patch });
  const active = group !== "All" || activity || query || sort || saved;
  return (
    <>
      <div className="catalog-tools">
        <div role="group" aria-label="Collection" className="flex">
          {["All", "Men", "Women"].map((value) => (
            <button
              key={value}
              aria-pressed={group === value}
              onClick={() => update({ group: value })}
            >
              {value}
            </button>
          ))}
        </div>
        <select
          aria-label="Activity"
          value={activity}
          onChange={(e) => update({ activity: e.target.value })}
        >
          <option value="">All activities</option>
          {activities.map((a) => (
            <option key={a.name}>{a.name}</option>
          ))}
        </select>
        <select
          aria-label="Sort by price"
          value={sort}
          onChange={(e) => update({ sort: e.target.value })}
        >
          <option value="">Featured</option>
          <option value="low">Price ↑</option>
          <option value="high">Price ↓</option>
        </select>
        <label className="catalog-search">
          <Search size={17} />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search"
            value={query}
            onChange={(e) => update({ query: e.target.value })}
          />
        </label>
        <button
          ref={savedButton}
          aria-pressed={saved}
          onClick={() => update({ saved: !saved })}
        >
          <Heart size={17} fill={saved ? "currentColor" : "none"} />
          Saved ({shop.saved.length})
        </button>
        <span role="status">
          {items.length} {items.length === 1 ? "product" : "products"}
        </span>
      </div>
      {active && (
        <button
          className="clear-filters"
          onClick={() => change(initialFilters)}
        >
          Clear filters <X size={15} />
        </button>
      )}
      {!items.length ? (
        <div className="py-12 text-center">
          <h3 className="font-bold text-lg">
            {saved && !shop.saved.length
              ? "No saved products yet"
              : "No matching products"}
          </h3>
          <p className="mt-2 text-sm">
            {saved && !shop.saved.length
              ? "Select the heart on a product to save it here."
              : "Try another search or clear your filters."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
          {items.map((item) => (
            <article key={item.id} className="relative">
              <button
                data-product={item.id}
                className="product text-left w-full"
                onClick={() => open(item)}
              >
                <span className="relative block aspect-square overflow-hidden">
                  <Image
                    src={"/images/" + item.image + ".webp"}
                    alt={item.imageAlt}
                    fill
                    quality={90}
                    sizes="(max-width:767px) 47vw, 23vw"
                  />
                </span>
                <span className="flex gap-1 my-3">
                  {item.colors.map((c) => (
                    <i
                      key={c}
                      title={c}
                      className="w-5 h-3"
                      style={{
                        background: "var(--color-" + c.toLowerCase() + ")",
                      }}
                    />
                  ))}
                </span>
                {item.name}
                <br />€{item.price}
              </button>
              <Favorite
                product={item}
                shop={shop}
                overlay
                beforeToggle={() => {
                  if (saved)
                    savedButton.current?.focus({ preventScroll: true });
                }}
              />
            </article>
          ))}
        </div>
      )}
    </>
  );
}
