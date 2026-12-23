import type { Episode } from "../data/mockApi";

/** Dependency-free bar chart: bar height is proportional to views. */
export default function ViewsChart({ episodes }: { episodes: Episode[] }) {
  const max = Math.max(...episodes.map((e) => e.views), 1);
  return (
    <section className="panel" aria-label="Views by episode">
      <h2>Views by episode</h2>
      <div className="chart">
        {episodes.map((e) => (
          <div className="chart-col" key={e.id} title={`${e.title} — ${e.views.toLocaleString()} views`}>
            <span className="chart-value">{(e.views / 1000).toFixed(1)}k</span>
            <div
              className={`chart-bar ${e.platform === "YouTube" ? "bar-yt" : "bar-fb"}`}
              style={{ height: `${Math.max(4, (e.views / max) * 100)}%` }}
            />
            <span className="chart-label">#{e.id}</span>
          </div>
        ))}
      </div>
      <p className="legend">
        <span className="swatch bar-yt" /> YouTube <span className="swatch bar-fb" /> Facebook
      </p>
    </section>
  );
}
