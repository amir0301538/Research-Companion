import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../../components/common/Icon";
import { features } from "./features";

const visibleCount = () =>
  window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
export default function FeaturesCarousel() {
  const [visible, setVisible] = useState(visibleCount);
  const [position, setPosition] = useState(0);
  const touch = useRef(null);
  const count = Math.ceil(features.length / visible);
  const current = Math.min(position, count - 1);
  useEffect(() => {
    const resize = () => setVisible(visibleCount());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const move = (direction) =>
    setPosition(Math.max(0, Math.min(current + direction, count - 1)));
  return (
    <section
      className="rc-features max-w-[1440px] mx-auto px-margin-desktop py-12 w-full"
      aria-roledescription="carousel"
      aria-label="Platform capabilities"
    >
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary mb-3 font-label-sm text-label-sm uppercase font-semibold">
          Platform Capabilities
        </div>
        <h2 className="font-headline-xl text-headline-xl text-primary tracking-tight">
          Everything You Need to Begin Your Research Journey
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-sm">
          Explore research opportunities, understand academic performance, and
          discover relevant scholarly resources through one unified platform.
        </p>
      </div>
      <div className="rc-features__carousel">
        <button
          type="button"
          className="rc-features__arrow rc-features__arrow--prev"
          disabled={current === 0}
          aria-hidden={current === 0}
          aria-label="Previous feature cards"
          onClick={() => move(-1)}
        >
          <Icon name="arrow_back" />
        </button>
        <div
          className="rc-features__viewport"
          onTouchStart={(event) => {
            touch.current = event.changedTouches[0].screenX;
          }}
          onTouchEnd={(event) => {
            if (touch.current != null) {
              const delta = event.changedTouches[0].screenX - touch.current;
              if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1);
              touch.current = null;
            }
          }}
        >
          <div
            className="rc-features__track"
            style={{
              transform: `translateX(calc(-${current * 100}% - ${current} * var(--rc-card-gap)))`,
            }}
          >
            {features.map((feature, index) => {
              const shown =
                index >= current * visible && index < (current + 1) * visible;
              return (
                <div
                  key={feature.title}
                  inert={!shown}
                  aria-hidden={!shown}
                  className="bg-surface-container-lowest p-space-lg rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center text-secondary mb-space-md group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                      <Icon name={feature.icon} className="text-[24px]" />
                    </div>
                    <h3 className="font-title-md text-title-md text-primary font-semibold mb-space-sm">
                      {feature.title}
                    </h3>
                    <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                      {feature.description}
                    </p>
                  </div>
                  <Link
                    className="inline-flex items-center gap-1 text-secondary font-title-md text-title-md hover:gap-2 transition-all"
                    to={feature.to}
                  >
                    <span>{feature.label}</span>
                    <Icon name="arrow_forward" className="text-[16px]" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
        <button
          type="button"
          className="rc-features__arrow rc-features__arrow--next"
          disabled={current === count - 1}
          aria-hidden={current === count - 1}
          aria-label="Next feature cards"
          onClick={() => move(1)}
        >
          <Icon name="arrow_forward" />
        </button>
      </div>
      <div
        className="rc-features__pagination"
        role="group"
        aria-label="Feature carousel pages"
      >
        {Array.from({ length: count }, (_, index) => (
          <button
            type="button"
            key={index}
            className="rc-features__dot"
            aria-label={`Show feature page ${index + 1} of ${count}`}
            aria-current={current === index}
            onClick={() => setPosition(index)}
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        Page {current + 1} of {count}
      </span>
    </section>
  );
}
