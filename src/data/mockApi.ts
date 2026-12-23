export interface Episode {
  id: number;
  title: string;
  platform: "YouTube" | "Facebook";
  views: number;
  likes: number;
  comments: number;
  subscribersGained: number;
  publishedAt: string;
}

/** Local mock API: same async shape as a real fetch(), so swapping in a
 *  live endpoint later only changes this file. */
const EPISODES: Episode[] = [
  { id: 1, title: "They Knocked Me Down… Then I Summoned ALL the Elements", platform: "YouTube", views: 18420, likes: 1320, comments: 148, subscribersGained: 212, publishedAt: "2026-12-22" },
  { id: 2, title: "They Knocked Me Down… Then I Summoned ALL the Elements", platform: "Facebook", views: 9640, likes: 810, comments: 96, subscribersGained: 87, publishedAt: "2026-12-23" },
  { id: 3, title: "Rooftop Chase at Dawn: The Stolen Gold Pendant", platform: "YouTube", views: 12110, likes: 940, comments: 121, subscribersGained: 154, publishedAt: "2026-12-23" },
  { id: 4, title: "Tokyo Rain Duel: Shadow Step vs Lightning Fist", platform: "YouTube", views: 7310, likes: 502, comments: 64, subscribersGained: 71, publishedAt: "2026-12-24" },
  { id: 5, title: "Desert Golem Rescue", platform: "Facebook", views: 5120, likes: 388, comments: 41, subscribersGained: 39, publishedAt: "2026-12-25" },
  { id: 6, title: "London Shadow Clones", platform: "YouTube", views: 15880, likes: 1204, comments: 173, subscribersGained: 198, publishedAt: "2026-12-26" },
];

export function fetchEpisodes(): Promise<Episode[]> {
  return new Promise((resolve) => setTimeout(() => resolve([...EPISODES]), 300));
}
