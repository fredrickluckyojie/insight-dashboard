import { useEffect, useMemo, useState } from "react";
import EpisodeTable from "./components/EpisodeTable";
import StatCard from "./components/StatCard";
import ViewsChart from "./components/ViewsChart";
import { fetchEpisodes, type Episode } from "./data/mockApi";

type PlatformFilter = "All" | Episode["platform"];

export default function App() {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [loading, setLoading] = useState(true);
  const [platform, setPlatform] = useState<PlatformFilter>("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetchEpisodes().then((data) => {
      if (!cancelled) {
        setEpisodes(data);
        setLoading(false);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = useMemo(
    () =>
      episodes.filter(
        (e) =>
          (platform === "All" || e.platform === platform) &&
          e.title.toLowerCase().includes(query.toLowerCase()),
      ),
    [episodes, platform, query],
  );

  const totals = useMemo(
    () => ({
      views: filtered.reduce((s, e) => s + e.views, 0),
      likes: filtered.reduce((s, e) => s + e.likes, 0),
      comments: filtered.reduce((s, e) => s + e.comments, 0),
      subs: filtered.reduce((s, e) => s + e.subscribersGained, 0),
    }),
    [filtered],
  );

  return (
    <main className="page">
      <header className="header">
        <h1>Insight Dashboard</h1>
        <p>Short-form video performance across YouTube and Facebook (mock data).</p>
      </header>

      <section className="controls" aria-label="Filters">
        {(["All", "YouTube", "Facebook"] as PlatformFilter[]).map((p) => (
          <button key={p} className={platform === p ? "chip active" : "chip"} onClick={() => setPlatform(p)}>
            {p}
          </button>
        ))}
        <input
          type="search"
          placeholder="Search episodes…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search episodes"
        />
      </section>

      {loading ? (
        <p className="empty">Loading episodes…</p>
      ) : (
        <>
          <section className="stats">
            <StatCard label="Total views" value={totals.views.toLocaleString()} hint={`${filtered.length} episodes`} />
            <StatCard label="Likes" value={totals.likes.toLocaleString()} />
            <StatCard label="Comments" value={totals.comments.toLocaleString()} />
            <StatCard label="Subscribers gained" value={totals.subs.toLocaleString()} />
          </section>
          <ViewsChart episodes={filtered} />
          <section className="panel">
            <h2>Episodes</h2>
            <EpisodeTable episodes={filtered} />
          </section>
        </>
      )}
    </main>
  );
}
