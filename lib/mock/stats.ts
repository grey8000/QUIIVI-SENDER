import type { DailyStat } from "@/lib/types";
import { dayKey, MOCK_NOW_MS } from "@/lib/mock/clock";
import { seeded } from "@/lib/mock/random";

const rng = seeded(90210);

/**
 * 90 jours d'envois, du plus ancien au plus récent : volume soutenu en
 * semaine, creux le week-end, et un pic d'échecs le 11e jour (incident
 * opérateur) pour que le graphe raconte quelque chose.
 */
function build(): DailyStat[] {
  const days: DailyStat[] = [];

  for (let offset = 89; offset >= 0; offset -= 1) {
    const date = dayKey(offset);
    const weekday = new Date(MOCK_NOW_MS - offset * 86_400_000).getUTCDay();
    const weekend = weekday === 0 || weekday === 6;

    const base = weekend ? rng.int(120, 210) : rng.int(360, 470);
    // Légère croissance du trafic sur la période.
    const growth = Math.round((90 - offset) * 0.9);
    const delivered = base + growth;

    const incident = offset === 11;
    const failed = incident ? rng.int(80, 110) : rng.int(3, 18);
    const received = weekend ? rng.int(4, 14) : rng.int(18, 46);

    days.push({ date, delivered, failed, received });
  }

  return days;
}

export const dailyStats: DailyStat[] = build();

export function statsForRange(days: 7 | 30 | 90): DailyStat[] {
  return dailyStats.slice(-days);
}

function sum(list: DailyStat[], key: keyof Omit<DailyStat, "date">): number {
  return list.reduce((total, day) => total + day[key], 0);
}

const last30 = statsForRange(30);
const today = dailyStats[dailyStats.length - 1];
const yesterday = dailyStats[dailyStats.length - 2];

const delivered30 = sum(last30, "delivered");
const failed30 = sum(last30, "failed");

export const overviewStats = {
  sentToday: today.delivered + today.failed,
  sentTodayDelta: Math.round(
    ((today.delivered + today.failed - (yesterday.delivered + yesterday.failed)) /
      (yesterday.delivered + yesterday.failed)) *
      1000
  ) / 10,
  deliveryRate: Math.round((delivered30 / (delivered30 + failed30)) * 1000) / 10,
  received30d: sum(last30, "received"),
  sent30d: delivered30 + failed30,
  failed30d: failed30,
};
