"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type TrendPoint = {
  date: string; // YYYY-MM-DD
  count: number;
};

type TrendChartProps = {
  data: TrendPoint[];
};

function formatTick(value: string) {
  // YYYY-MM-DD → MM/DD
  if (value.length >= 10) return `${value.slice(5, 7)}/${value.slice(8, 10)}`;
  return value;
}

export default function TrendChart({ data }: TrendChartProps) {
  if (data.length === 0) {
    return (
      <div className="dashboard-chart-empty">
        아직 데이터가 없어요. 첫 신청을 기다리고 있어요.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart
        data={data}
        margin={{ top: 16, right: 16, bottom: 8, left: 0 }}
      >
        <CartesianGrid strokeDasharray="4 4" stroke="#E9E2FF" />
        <XAxis
          dataKey="date"
          tickFormatter={formatTick}
          stroke="#6B4EE6"
          tick={{ fontSize: 12 }}
          tickMargin={8}
        />
        <YAxis
          allowDecimals={false}
          stroke="#6B4EE6"
          tick={{ fontSize: 12 }}
          width={32}
        />
        <Tooltip
          contentStyle={{
            borderRadius: 12,
            border: "1px solid #E9E2FF",
            fontSize: 13,
          }}
          labelFormatter={(label) =>
            typeof label === "string" ? formatTick(label) : String(label ?? "")
          }
          formatter={(value) => [`${value ?? 0}명`, "신청"]}
        />
        <Line
          type="monotone"
          dataKey="count"
          stroke="#6B4EE6"
          strokeWidth={2.5}
          dot={{ r: 4, fill: "#6B4EE6" }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
