import { useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import ChartTooltip from '../components/ChartTooltip';
import {
  formatVND,
  getDailyData,
  getWeeklyData,
  getGoldenHour,
  getBestDay,
  getAvgPerTrip,
} from '../utils/stats';

export default function Stats({ trips }) {
  const [barDays, setBarDays] = useState(7);
  const dailyData = getDailyData(trips, barDays);
  const weeklyData = getWeeklyData(trips);
  const goldenHour = getGoldenHour(trips);
  const bestDay = getBestDay(trips);
  const avgPerTrip = getAvgPerTrip(trips);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Thống kê</h1>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card rounded-xl p-3 border border-surface-light text-center">
          <div className="text-text-muted text-xs mb-1">TB/chuyến</div>
          <div className="font-bold text-sm">{formatVND(Math.round(avgPerTrip))}</div>
        </div>
        <div className="bg-card rounded-xl p-3 border border-surface-light text-center">
          <div className="text-text-muted text-xs mb-1">Ngày cao nhất</div>
          <div className="font-bold text-sm">
            {bestDay ? formatVND(bestDay.total) : '—'}
          </div>
          {bestDay && <div className="text-text-muted text-xs">{bestDay.date}</div>}
        </div>
        <div className="bg-card rounded-xl p-3 border border-surface-light text-center">
          <div className="text-text-muted text-xs mb-1">Giờ vàng</div>
          <div className="font-bold text-sm">{goldenHour || '—'}</div>
        </div>
      </div>

      <div className="bg-card rounded-2xl p-4 border border-surface-light">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-text-muted">Tip theo ngày</h3>
          <div className="flex gap-1">
            {[7, 30].map((d) => (
              <button
                key={d}
                onClick={() => setBarDays(d)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  barDays === d
                    ? 'bg-primary text-white'
                    : 'bg-surface-light text-text-muted'
                }`}
              >
                {d} ngày
              </button>
            ))}
          </div>
        </div>
        {dailyData.some((d) => d.total > 0) ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#312e81" vertical={false} />
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                interval={barDays === 30 ? 4 : 0}
              />
              <YAxis hide />
              <Tooltip content={<ChartTooltip />} />
              <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[200px] flex items-center justify-center text-text-muted text-sm">
            Chưa có dữ liệu
          </div>
        )}
      </div>

      <div className="bg-card rounded-2xl p-4 border border-surface-light">
        <h3 className="text-sm font-semibold text-text-muted mb-3">Xu hướng theo tuần</h3>
        {weeklyData.some((d) => d.total > 0) ? (
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#312e81" vertical={false} />
              <XAxis
                dataKey="week"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />
              <YAxis hide />
              <Tooltip content={<ChartTooltip />} />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#10b981"
                strokeWidth={2.5}
                dot={{ fill: '#10b981', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[200px] flex items-center justify-center text-text-muted text-sm">
            Chưa có dữ liệu
          </div>
        )}
      </div>

      <div className="text-center text-text-muted text-sm py-2">
        Tổng {trips.length} chuyến · {formatVND(trips.reduce((s, t) => s + t.amount, 0))}
      </div>
    </div>
  );
}
