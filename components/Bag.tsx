import Image from "next/image";
import {
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { lineKey, MAX_QUANTITY, type Shop } from "./useShop";

export function Quantity({
  amount,
  change,
  label,
  max = MAX_QUANTITY,
}: {
  amount: number;
  change: (n: number) => void;
  label: string;
  max?: number;
}) {
  return (
    <div className="quantity" role="group" aria-label={label}>
      <button
        disabled={amount <= 1}
        aria-label="Decrease quantity"
        onClick={() => change(amount - 1)}
      >
        <Minus size={16} />
      </button>
      <output aria-label="Quantity">{amount}</output>
      <button
        disabled={amount >= max}
        aria-label="Increase quantity"
        onClick={() => change(amount + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}

export function Bag({
  shop,
  checkout,
  continueShopping,
}: {
  shop: Shop;
  checkout: () => void;
  continueShopping: () => void;
}) {
  const { lines, count, subtotal } = shop;
  return (
    <div className="bag-content">
      {count ? (
        <div className="bag-items">
          <ul>
            {lines.map(({ line, product }) => {
              const variant = [product.name, line.color, line.size].join(", ");
              return (
                <li key={lineKey(line)} className="bag-row">
                  <Image
                    width={144}
                    height={144}
                    quality={90}
                    alt=""
                    src={"/images/" + product.image + ".webp"}
                  />
                  <div className="bag-info">
                    <div className="flex justify-between gap-2">
                      <strong>{product.name}</strong>
                      <strong>€{product.price * line.quantity}</strong>
                    </div>
                    <p className="variant">
                      <i
                        style={{
                          background:
                            "var(--color-" + line.color.toLowerCase() + ")",
                        }}
                      />
                      {line.color} <span>Size {line.size}</span>
                    </p>
                    <p className="unit-price">€{product.price} each</p>
                    <div className="flex items-center justify-between">
                      <Quantity
                        label={variant}
                        amount={line.quantity}
                        change={(n) => shop.quantity(line, n)}
                      />
                      <button
                        className="remove"
                        aria-label={"Remove " + variant}
                        onClick={(e) => {
                          const row = e.currentTarget.closest("li");
                          const adjacent =
                            row?.nextElementSibling ??
                            row?.previousElementSibling;
                          const target =
                            adjacent?.querySelector<HTMLButtonElement>(
                              ".remove",
                            ) ??
                            e.currentTarget
                              .closest("dialog")
                              ?.querySelector<HTMLAnchorElement>(".continue");
                          target?.focus();
                          shop.quantity(line, 0);
                        }}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="photo-note">
            Photos are illustrative. Your selected colors are listed above.
          </p>
        </div>
      ) : (
        <div className="shop-message">
          <ShoppingBag size={52} />
          <h3>Your bag is empty.</h3>
        </div>
      )}
      <div className={count ? "bag-summary" : "empty-action"}>
        {count > 0 && (
          <>
            <div aria-live="polite" className="subtotal">
              <span>Subtotal</span>
              <span>€{subtotal}</span>
            </div>
            <button className="shop-action" onClick={checkout}>
              Demo checkout <ArrowRight size={19} />
            </button>
          </>
        )}
        <a
          href="#collection"
          className={"continue " + (count ? "" : "shop-action")}
          onClick={continueShopping}
        >
          {count ? (
            "Continue shopping"
          ) : (
            <>
              Explore the collection <ArrowRight size={19} />
            </>
          )}
        </a>
      </div>
    </div>
  );
}

export function Checkout({ back }: { back: () => void }) {
  return (
    <div className="shop-message">
      <Check size={48} />
      <h3>Demo checkout</h3>
      <p>
        This is a fictional sportswear storefront created as an independent
        portfolio project. No payment or order will be processed.
      </p>
      <button className="shop-action" onClick={back}>
        Back to bag
      </button>
    </div>
  );
}
