import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { Heart, ShoppingBag, X } from "lucide-react";
import { matches, products, sizes, type Product } from "../app/catalog";
import { Bag, Checkout, Quantity } from "./Bag";
import { MAX_QUANTITY, type Shop } from "./useShop";

export type Panel = Product | "Search" | "Shopping bag" | "Menu" | "Checkout";
type ItemProps = { product: Product; shop: Shop };

export function Favorite({
  product,
  shop,
  overlay = false,
  beforeToggle,
}: ItemProps & { overlay?: boolean; beforeToggle?: () => void }) {
  const active = shop.saved.includes(product.id);
  return (
    <button
      className={overlay ? "favorite" : "save-detail"}
      aria-label={"Save " + product.name}
      aria-pressed={active}
      onClick={() => {
        beforeToggle?.();
        shop.toggle(product);
      }}
    >
      <Heart fill={active ? "currentColor" : "none"} />
    </button>
  );
}

export function Feedback({ notice }: { notice: Shop["notice"] }) {
  return (
    <div className="feedback" role="status" aria-atomic="true">
      {notice && <span>{notice.message}</span>}
    </div>
  );
}

function Details({
  product,
  shop,
  viewBag,
  close,
}: ItemProps & { viewBag: () => void; close: () => void }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState("");
  const [requested, setAmount] = useState(1);
  const available = shop.remaining({ id: product.id, color, size });
  const amount = Math.min(requested, available);
  const [invalid, setInvalid] = useState(false);
  const firstSize = useRef<HTMLButtonElement>(null);
  function add() {
    if (!size) {
      setInvalid(true);
      firstSize.current?.focus({ preventScroll: true });
      firstSize.current?.scrollIntoView({ block: "center" });
      return;
    }
    shop.add({ id: product.id, color, size, quantity: amount });
    viewBag();
  }
  return (
    <div className="quick-view">
      <button className="quick-close" aria-label="Close" onClick={close}>
        <X />
      </button>
      <div className="quick-photo">
        <Image
          src={"/images/" + product.image + ".webp"}
          alt={product.imageAlt}
          width={1600}
          height={1600}
          loading="eager"
          fetchPriority="high"
          quality={90}
          sizes="(max-width: 819px) 100vw, (max-width: 1190px) 49vw, 582px"
        />
      </div>
      <div className="quick-info">
        <div className="quick-copy">
          <p className="drop-label">Motion Series / Drop 001</p>
          <h2 id="panel-title" tabIndex={-1}>
            {product.name}
          </h2>
          <p className="quick-price">
            €{product.price} <span>{product.group}</span>
          </p>
          <p className="quick-description">{product.description}</p>
          <fieldset className="options swatches">
            <legend>
              Color <span>{color}</span>
            </legend>
            <div>
              {product.colors.map((c) => (
                <button
                  key={c}
                  aria-label={c}
                  title={c}
                  aria-pressed={c === color}
                  onClick={() => setColor(c)}
                >
                  <i
                    style={{
                      background: "var(--color-" + c.toLowerCase() + ")",
                    }}
                  />
                </button>
              ))}
            </div>
          </fieldset>
          <p className="photo-note">
            Illustrative photo in {product.colors[0]}. Fictional variants share
            this image.
          </p>
          <fieldset className="options">
            <legend>Size</legend>
            <div>
              {sizes.map((s, i) => (
                <button
                  key={s}
                  ref={i === 0 ? firstSize : null}
                  aria-pressed={s === size}
                  aria-describedby={invalid ? "size-error" : undefined}
                  onClick={() => {
                    setSize(s);
                    setInvalid(false);
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>
          {invalid && (
            <p
              id="size-error"
              className="mt-2 text-sm font-semibold text-red-800"
              role="alert"
            >
              Select a size before adding to your bag.
            </p>
          )}
          <div className="quick-quantity">
            <strong>Quantity</strong>
            <Quantity
              amount={amount}
              max={available}
              change={setAmount}
              label={product.name}
            />
          </div>
          {amount === available && (
            <p role="status" className="text-xs mt-2">
              Limit of {MAX_QUANTITY} per size and color, including items in
              your bag.
            </p>
          )}
        </div>
        <div className="purchase">
          <Feedback notice={shop.notice} />
          <button className="shop-action" disabled={!available} onClick={add}>
            <ShoppingBag size={18} />
            {available
              ? `Add to bag · €${amount * product.price}`
              : "Bag limit reached"}
          </button>
          <Favorite product={product} shop={shop} />
        </div>
      </div>
    </div>
  );
}

function SearchPanel({
  open,
  showResults,
}: {
  open: (p: Panel) => void;
  showResults: (query: string) => void;
}) {
  const [query, setQuery] = useState("");
  const results = products.filter((p) => matches(p, query));
  return (
    <>
      <input
        aria-label="Search collection"
        type="search"
        placeholder="Search the Motion Series"
        className="border w-full p-3 mb-5"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.nativeEvent.isComposing) {
            e.preventDefault();
            showResults(query);
          }
        }}
      />
      {results.map((p) => (
        <button
          key={p.id}
          onClick={() => open(p)}
          className="flex gap-4 items-center w-full py-2"
        >
          <Image
            src={"/images/" + p.image + ".webp"}
            width={72}
            height={72}
            alt=""
          />
          {p.name}
          <span className="ml-auto">€{p.price}</span>
        </button>
      ))}
      {!results.length && <p role="status">No matching products.</p>}
      <button className="shop-action mt-6" onClick={() => showResults(query)}>
        View results ({results.length})
      </button>
    </>
  );
}

export function Drawer({
  panel,
  close,
  resetCollection,
  open,
  children,
  shop,
  showResults,
}: {
  panel: Panel;
  close: () => void;
  resetCollection: () => void;
  open: (p: Panel) => void;
  children: React.ReactNode;
  shop: Shop;
  showResults: (query: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    const productId = trigger?.getAttribute("data-product");
    dialog.showModal();
    return () => {
      dialog.close();
      // Removing a favorite can unmount its grid button while the drawer is open.
      if (productId && !trigger?.isConnected) {
        const target =
          document.querySelector<HTMLElement>(
            `[data-product="${productId}"]`,
          ) ?? document.querySelector<HTMLElement>(".catalog-tools > button");
        target?.focus({ preventScroll: true });
      }
    };
  }, []);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.scrollTop = 0;
    dialog
      .querySelector<HTMLElement>(panel === "Search" ? "input" : "#panel-title")
      ?.focus({ preventScroll: true });
  }, [panel]);
  return (
    <dialog
      className={
        typeof panel !== "string"
          ? "product-modal"
          : panel === "Shopping bag"
            ? "bag-drawer"
            : undefined
      }
      aria-labelledby="panel-title"
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      {typeof panel !== "string" ? (
        <Details
          key={panel.id}
          product={panel}
          shop={shop}
          close={close}
          viewBag={() => open("Shopping bag")}
        />
      ) : (
        <div className="drawer-inner">
          <div className="drawer-head">
            <h2 id="panel-title" tabIndex={-1}>
              {panel}
            </h2>
            {panel === "Shopping bag" && (
              <span className="bag-count">
                {shop.count} {shop.count === 1 ? "item" : "items"}
              </span>
            )}
            <button aria-label="Close" onClick={close}>
              <X />
            </button>
            <Feedback notice={shop.notice} />
          </div>
          {panel === "Menu" ? (
            children
          ) : panel === "Search" ? (
            <SearchPanel open={open} showResults={showResults} />
          ) : panel === "Shopping bag" ? (
            <Bag
              shop={shop}
              continueShopping={() => {
                if (!shop.count) resetCollection();
                close();
              }}
              checkout={() => open("Checkout")}
            />
          ) : (
            <Checkout back={() => open("Shopping bag")} />
          )}
        </div>
      )}
    </dialog>
  );
}
