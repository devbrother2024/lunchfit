import Link from "next/link";

import { getSupabaseAdmin } from "@/lib/supabase/server";

import TrendChart, { type TrendPoint } from "./TrendChart";

export const dynamic = "force-dynamic";

const TREND_DAYS = 14;
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

type DashboardStats = {
  total: number;
  todayCount: number;
  weekCount: number;
  trend: TrendPoint[];
};

function toKstDateString(date: Date): string {
  const shifted = new Date(date.getTime() + KST_OFFSET_MS);
  return shifted.toISOString().slice(0, 10);
}

function buildEmptyTrend(): TrendPoint[] {
  const out: TrendPoint[] = [];
  const now = Date.now();
  for (let i = TREND_DAYS - 1; i >= 0; i -= 1) {
    const day = new Date(now - i * 24 * 60 * 60 * 1000);
    out.push({ date: toKstDateString(day), count: 0 });
  }
  return out;
}

async function loadStats(): Promise<DashboardStats> {
  const supabase = getSupabaseAdmin();
  const trend = buildEmptyTrend();
  const trendIndex = new Map(trend.map((p, i) => [p.date, i]));

  const since = new Date(
    Date.now() - (TREND_DAYS - 1) * 24 * 60 * 60 * 1000
  );
  since.setUTCHours(0, 0, 0, 0);

  const [totalResult, rangeResult] = await Promise.all([
    supabase.from("applications").select("id", { count: "exact", head: true }),
    supabase
      .from("applications")
      .select("created_at")
      .gte("created_at", since.toISOString()),
  ]);

  if (totalResult.error) {
    console.error("[dashboard:total]", totalResult.error);
  }
  if (rangeResult.error) {
    console.error("[dashboard:range]", rangeResult.error);
  }

  const total = totalResult.count ?? 0;
  const rows = (rangeResult.data ?? []) as Array<{ created_at: string }>;

  const todayKey = toKstDateString(new Date());
  let todayCount = 0;
  let weekCount = 0;
  const weekCutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;

  for (const row of rows) {
    const ts = new Date(row.created_at).getTime();
    if (Number.isNaN(ts)) continue;
    const key = toKstDateString(new Date(ts));
    const idx = trendIndex.get(key);
    if (idx !== undefined) {
      trend[idx].count += 1;
    }
    if (key === todayKey) todayCount += 1;
    if (ts >= weekCutoff) weekCount += 1;
  }

  return { total, todayCount, weekCount, trend };
}

export default async function DashboardPage() {
  const stats = await loadStats();
  const peak = stats.trend.reduce(
    (max, p) => (p.count > max ? p.count : max),
    0
  );

  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <Link href="/" className="apply-logo">
          <span className="logo-mark">🍱</span>
          런치핏 대시보드
        </Link>
        <Link href="/" className="apply-exit">
          메인으로
        </Link>
      </header>

      <section className="dashboard-card">
        <div className="dashboard-heading">
          <span className="apply-eyebrow">SURVEY DASHBOARD</span>
          <h1 className="apply-title">신청 현황 한눈에 보기</h1>
          <p className="apply-hint">
            지금까지 모인 신청 수와 최근 {TREND_DAYS}일간의 추이입니다.
          </p>
        </div>

        <div className="dashboard-stats">
          <StatCard
            label="총 신청자"
            value={stats.total.toLocaleString("ko-KR")}
            unit="명"
            tone="primary"
          />
          <StatCard
            label="오늘 신청"
            value={stats.todayCount.toLocaleString("ko-KR")}
            unit="명"
          />
          <StatCard
            label="최근 7일"
            value={stats.weekCount.toLocaleString("ko-KR")}
            unit="명"
          />
          <StatCard
            label="피크일 신청"
            value={peak.toLocaleString("ko-KR")}
            unit="명"
            hint={`최근 ${TREND_DAYS}일 중 가장 많은 하루`}
          />
        </div>

        <div className="dashboard-chart">
          <div className="dashboard-chart-header">
            <h2 className="dashboard-chart-title">최근 {TREND_DAYS}일 신청 추이</h2>
            <span className="dashboard-chart-sub">KST 기준 · 일자별</span>
          </div>
          <TrendChart data={stats.trend} />
        </div>
      </section>
    </main>
  );
}

function StatCard({
  label,
  value,
  unit,
  tone,
  hint,
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "primary";
  hint?: string;
}) {
  return (
    <div className={`stat-card ${tone === "primary" ? "is-primary" : ""}`}>
      <span className="stat-label">{label}</span>
      <div className="stat-value-row">
        <span className="stat-value">{value}</span>
        {unit && <span className="stat-unit">{unit}</span>}
      </div>
      {hint && <span className="stat-hint">{hint}</span>}
    </div>
  );
}
