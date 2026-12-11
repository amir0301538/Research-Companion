import { features } from "./features";

export default function ResearchTicker() {
  return (
    <section
      className="rc-headlines max-w-[1440px] mx-auto px-margin-desktop w-full"
      aria-label="Research insights"
    >
      <div
        className="rc-headlines__strip"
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

      </div>
    </section>
  );
}
