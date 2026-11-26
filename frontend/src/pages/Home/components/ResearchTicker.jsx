import { useState } from "react";
import Icon from "../../../components/common/Icon";
import { features } from "./features";

export default function ResearchTicker() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      className="rc-headlines max-w-[1440px] mx-auto px-margin-desktop w-full"
      aria-label="Research insights"
    >
      <div
        className={`rc-headlines__strip ${paused ? "rc-headlines--paused" : ""}`}
      >
        <span className="rc-headlines__label">RESEARCH INSIGHTS</span>
        <div className="rc-headlines__viewport" aria-live="off">
          <div className="rc-headlines__track">
            {[0, 1].map((copy) => (
              <div
                className="rc-headlines__group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {features.map((feature) => (
                  <span className="rc-headlines__item" key={feature.title}>
                    <span
                      className="rc-headlines__separator"
                      aria-hidden="true"
                    >
                      ◆
                    </span>
                    {feature.description}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <button
          type="button"
          className="rc-headlines__toggle"
          aria-pressed={paused}
          aria-label={
            paused ? "Resume research insights" : "Pause research insights"
          }
          onClick={() => setPaused((value) => !value)}
        >
          <Icon name={paused ? "play_arrow" : "pause"} />
        </button>
      </div>
    </section>
  );
}
