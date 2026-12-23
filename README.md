# Insight Dashboard

A responsive analytics dashboard for short-form video performance across
YouTube and Facebook. Built with **React 18 + TypeScript + Vite**, consuming a
local mock API with the same async shape as a real `fetch()` endpoint, so
swapping in live data only changes `src/data/mockApi.ts`.

## Features

- Stat cards: total views, likes, comments, subscribers gained (live-filtered)
- Dependency-free bar chart (views by episode, colour-coded by platform)
- Platform filter chips (All / YouTube / Facebook) + text search
- Episode table with platform badges and tabular numbers
- Loading state, empty state, accessible labels, dark theme

## Tech stack

React 18, TypeScript (strict), Vite 5, plain CSS (custom properties, grid,
flexbox). No chart or UI libraries — components are hand-built.

## Setup

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks (tsc) and builds to dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  App.tsx                  state, filtering, totals
  data/mockApi.ts          Episode type + async mock data source
  components/
    StatCard.tsx
    ViewsChart.tsx         proportional bar chart, no dependencies
    EpisodeTable.tsx
  styles.css               dark theme, responsive grid
```

## Screenshot

Run `npm run dev` and capture the dashboard: dark UI, gold active filter
chip, red/blue platform bars, stat cards across the top. The sample data is
clearly labelled "mock data" in the UI.
