import type { Episode } from "../data/mockApi";

export default function EpisodeTable({ episodes }: { episodes: Episode[] }) {
  if (!episodes.length) return <p className="empty">No episodes match your filters.</p>;
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Episode</th>
          <th>Platform</th>
          <th className="num">Views</th>
          <th className="num">Likes</th>
          <th className="num">Comments</th>
          <th className="num">Subs gained</th>
          <th>Published</th>
        </tr>
      </thead>
      <tbody>
        {episodes.map((e) => (
          <tr key={e.id}>
            <td>{e.title}</td>
            <td>
              <span className={`badge ${e.platform === "YouTube" ? "badge-yt" : "badge-fb"}`}>{e.platform}</span>
            </td>
            <td className="num">{e.views.toLocaleString()}</td>
            <td className="num">{e.likes.toLocaleString()}</td>
            <td className="num">{e.comments.toLocaleString()}</td>
            <td className="num">{e.subscribersGained.toLocaleString()}</td>
            <td>{e.publishedAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
