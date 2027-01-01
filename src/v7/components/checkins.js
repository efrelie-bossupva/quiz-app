import { supabase } from "../../lib/supabase";

export const METRICS = ["energy", "sleep", "cravings", "mood"];
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export function userId() {
  try {
    return JSON.parse(localStorage.getItem("v7-user"))?.id || null;
  } catch {
    return null;
  }
}

export async function fetchCheckins() {
  const id = userId();
  if (!id) return [];
  const { data, error } = await supabase.rpc("list_checkins_v7", { p_id: id });
  return error || !data ? [] : data;
}

// Groups check-ins into weeks counted from the user's first check-in.
// Each week holds the average of every check-in made in it.
export function weekly(rows) {
  if (!rows.length) return [];
  const start = new Date(rows[0].created_at).getTime();
  const byWeek = new Map();
  rows.forEach((r) => {
    const n = Math.floor((new Date(r.created_at).getTime() - start) / WEEK_MS) + 1;
    if (!byWeek.has(n)) byWeek.set(n, []);
    byWeek.get(n).push(r);
  });
  return [...byWeek.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([week, list]) => {
      const row = { week, count: list.length };
      METRICS.forEach((m) => {
        row[m] = Math.round((list.reduce((s, r) => s + r[m], 0) / list.length) * 10) / 10;
      });
      return row;
    });
}
