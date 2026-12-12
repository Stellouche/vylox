"use client";
import "../components/shop.css";
import { useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  MotionConfig,
} from "motion/react";
import {
  ArrowRight,
  Menu,
  Search,
  ShoppingBag,
  Camera,
  Play,
  Music2,
} from "lucide-react";
import { activities, brand } from "./catalog";
import { Drawer, Feedback, type Panel } from "../components/Shop";
import { Catalogue, initialFilters } from "../components/Catalogue";
import { useShop } from "../components/useShop";
import { Campaign, Hero } from "../components/Campaign";

const reveal = {
  initial: { y: 22 },
  whileInView: { y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5 },
};
export default function Home() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [filters, setFilters] = useState(initialFilters);
  const shopping = useShop();
  const [solid, setSolid] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 30));
  const logo = (
    <a className="logo" href="#top">
      {brand.name}
    </a>
  );
  const shop = ["Men", "Women", "Collections"].map((name) => (
    <a
      href="#collection"
      key={name}
      onClick={() => {
        setFilters({
          ...initialFilters,
          group: name === "Collections" ? "All" : name,
        });
        setPanel(null);
      }}
    >
      {name}
    </a>
  ));
  const links = (
    <>
      {shop}
      <a href="#about" onClick={() => setPanel(null)}>
        About
      </a>
    </>
  );
  return (
    <MotionConfig reducedMotion="user">
      <header className={solid ? "solid" : ""}>
        {logo}
        <nav>{links}</nav>
        <div className="flex">
          <button aria-label="Search" onClick={() => setPanel("Search")}>
            <Search />
          </button>
          <button
            className="relative"
            aria-label={`Shopping bag, ${shopping.count} ${shopping.count === 1 ? "item" : "items"}`}
            onClick={() => setPanel("Shopping bag")}
          >
            <ShoppingBag />
            <small>{shopping.count}</small>
          </button>
          <button
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setPanel("Menu")}
          >
            <Menu />
          </button>
        </div>
      </header>
      <main id="top">
        <Hero reset={() => setFilters(initialFilters)} />
        <motion.section {...reveal} id="collection" className="wrap">
          <div className="intro">
            <div>
              <p className="label">Drop 001</p>
              <h2>The Motion Series.</h2>
            </div>
            <p>
              A performance collection designed for training, running and
              everyday movement.
            </p>
          </div>
          <Catalogue
            filters={filters}
            change={setFilters}
            shop={shopping}
            open={setPanel}
          />
        </motion.section>
        <motion.section {...reveal} className="wrap activity" id="activity">
          <h2>Shop by activity</h2>
          <div className="grid sm:grid-cols-3 gap-3">
            {activities.map(({ name, image }) => (
              <a
                href="#collection"
                onClick={() =>
                  setFilters({ ...initialFilters, activity: name })
                }
                key={name}
              >
                <Image
                  src={"/images/" + image + ".webp"}
                  alt=""
                  fill
                  quality={90}
                  sizes="(max-width:639px) 93vw, 31vw"
                />
                <span>
                  {name}
                  <ArrowRight />
                </span>
              </a>
            ))}
          </div>
        </motion.section>
        <Campaign />
      </main>
      <footer>
        <div className="grid grid-cols-2 md:grid-cols-[2fr_1fr_1fr_1fr] gap-8">
          {logo}
          <nav aria-label="Shop">
            <strong>Shop</strong>
            {shop}
          </nav>
          <nav aria-label="About">
            <strong>About</strong>
            <a href="#about">Our story</a>
            <a href="#values">Our values</a>
            <a href="#newsletter">Newsletter</a>
          </nav>
          <div>
            <strong>Follow (demo)</strong>
            <div className="flex gap-4">
              <Camera />
              <Play />
              <Music2 />
            </div>
          </div>
        </div>
        <p>
          Independent fictional sportswear concept. No products are sold through
          this website. Photos are illustrative. No affiliation or endorsement
          is implied.
        </p>
      </footer>
      {!panel && <Feedback notice={shopping.notice} />}
      {panel && (
        <Drawer
          shop={shopping}
          resetCollection={() => setFilters(initialFilters)}
          showResults={(query) => {
            setFilters({ ...initialFilters, query });
            setPanel(null);
            document.getElementById("collection")?.scrollIntoView();
          }}
          panel={panel}
          open={setPanel}
          close={() => setPanel(null)}
        >
          <nav>{links}</nav>
        </Drawer>
      )}
    </MotionConfig>
  );
}
