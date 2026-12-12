import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Feather,
  Infinity as Loop,
  Layers,
  Pause,
  Play,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { brand } from "../app/catalog";

export function Hero({ reset }: { reset: () => void }) {
  const [paused, setPaused] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 70]);
  return (
    <>
      <section className="hero relative overflow-hidden text-white">
        <motion.div className="absolute inset-0" style={{ y }}>
          <Image
            src="/images/gym-ponytail.webp"
            alt=""
            fill
            preload
            quality={90}
            sizes="(max-width: 767px) 880px, (max-width: 1053px) 930px, 87vw"
          />
        </motion.div>
        <div className="relative">
          <p className="label">Performance sportswear</p>
          <h1>
            <span>Motion is</span> <span>Everything.</span>
          </h1>
          <p>Performance apparel built for every move.</p>
          <div className="actions flex gap-5">
            <a href="#collection" onClick={reset}>
              Explore the collection <ArrowRight size={19} />
            </a>
            <a href="#about">Discover Vylox</a>
          </div>
        </div>
      </section>
      <div className="ticker">
        <div
          aria-hidden="true"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}>
              {brand.tagline} <b /> Built for performance <b /> Made to move{" "}
              <b />
            </span>
          ))}
        </div>
        <button
          type="button"
          aria-label={
            paused ? "Resume campaign ticker" : "Pause campaign ticker"
          }
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play size={16} /> : <Pause size={16} />}
        </button>
      </div>
    </>
  );
}
const values = [
  [Zap, "Performance focused"],
  [Layers, "Technical design"],
  [Feather, "Everyday comfort"],
  [Loop, "Versatile by design"],
] as const;
export function Campaign() {
  const [done, setDone] = useState(false);
  return (
    <>
      <section id="about" className="relative text-white">
        <Image
          src="/images/industrial-pullup.webp"
          alt=""
          fill
          quality={90}
          sizes="(max-width: 500px) 500px, (max-width: 767px) 100vw, 65vw"
        />
        <div className="relative">
          <h2>
            Never
            <br />
            stand still.
          </h2>
          <p>
            More than apparel, it’s a mindset.
            <br />
            Designed for those who keep moving forward.
          </p>
        </div>
      </section>
      <ul id="values" className="grid grid-cols-2 sm:grid-cols-4">
        {values.map(([Icon, label]) => (
          <li key={label}>
            <Icon size={34} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
      <section id="newsletter" className="text-center">
        <h2>Join the Vylox movement.</h2>
        <p>
          Be the first to know about new drops, collections and exclusive
          updates.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.currentTarget.reset();
            setDone(true);
          }}
        >
          <input
            aria-label="Email address"
            type="email"
            placeholder="Enter your email"
            autoComplete="off"
            required
            onChange={() => setDone(false)}
          />
          <button aria-label="Submit demo signup">
            <ArrowRight />
          </button>
        </form>
        <div role="status">
          {done && "Demo complete. No email was saved or sent."}
        </div>
      </section>
    </>
  );
}
