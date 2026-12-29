import { useEffect, useRef, useState } from "react";
import {Link} from "react-router-dom";
import Icon from "../common/Icon";
import "./dataset-statistics-cards.css";

const statistics = [
  { key: "universities", icon: "account_balance", label: "HEIs", description: "Institutions actively benchmarked across core engineering and computing departments." },
  { key: "researchers", icon: "group", label: "Scholar Profiles", description: "Comprehensive faculty citations, co-author webs, and persistent topic records." },
  { key: "publications", icon: "article", label: "Publications", description: "Peer-reviewed manuscripts, book chapters, and indexed conference contributions." },
  { key: "researchAreas", icon: "hub", label: "Research Areas", description: "Structured taxonomies from Robotics, Artificial Intelligence to Biomedical Systems." },
];

const reelDigits = Array.from({ length: 40 }, (_, i) => i % 10);

function RollingStatistic({ value, index }) {
  const host = useRef(null);
  const [visible, setVisible] = useState(false);
  const formatted = value?.toLocaleString() ?? "—";

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      // Start after the number becomes visible; replay on the next visit.
      if (entry.intersectionRatio >= .25) setVisible(true);
      else if (!entry.isIntersecting) setVisible(false);
    }, { threshold: [0, .25] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={host} className="rc-dataset-stat-number rc-stat-rolling-number">
      <span className="rc-stat-accessible-number">{formatted}</span>
      <span className="rc-stat-visible-number" aria-hidden="true" key={formatted}>
        {Array.from(formatted, (character, position) => {
          if (!visible || !/^[0-9]$/.test(character)) {
            return <span className="rc-stat-static-character" key={position}>{character}</span>;
          }
          const digit = Number(character);
          // Spin up several rounds, then spin down one round to the actual digit.
          // Each reel finishes on the real count, not a random number.
          return (
            <span className="rc-stat-reel" key={position}>
              <span
                className="rc-stat-reel-track"
                style={{
                  "--rc-reel-peak": `${-(30 + digit) * 2.5}%`,
                  "--rc-reel-final": `${-(20 + digit) * 2.5}%`,
                  "--rc-reel-delay": `${index * 65 + position * 45}ms`,
                  "--rc-reel-duration": `${1250 + position * 85}ms`,
                }}
              >
                {reelDigits.map((number, row) => (
                  <span className="rc-stat-reel-digit" key={row}>{number}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

export default function DatasetStatisticsCards({ data, items = statistics, compact = false, ariaLabel = "Research dataset statistics" }) {
  return (
    <div className={`rc-dataset-stat-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter ${compact?"rc-dataset-stat-compact":""}`} aria-label={ariaLabel} data-stat-count={items.length}>
      {items.map(({ key, icon, label, description, href, action }, index) => (
        <article key={key} className="rc-dataset-stat-card bg-surface-container-lowest rounded-2xl shadow-sm flex flex-col items-center text-center">
          <div className="rc-dataset-stat-icon">
            <Icon name={icon} />
          </div>
          <RollingStatistic value={data?.[key]} index={index} />
          <h3 className="rc-dataset-stat-label">{label}</h3>
          {description && <p className="rc-dataset-stat-description">{description}</p>}{href && <Link className="rc-button secondary mt-3" to={href}>{action??label} <Icon name="arrow_forward"/></Link>}
        </article>
      ))}
    </div>
  );
}
