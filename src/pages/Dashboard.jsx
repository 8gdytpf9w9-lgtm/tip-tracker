import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../components/StatCard';
import ChartTooltip from '../components/ChartTooltip';
import { isToday, isThisWeek, isThisMonth, sumTips, getDailyData } from '../utils/stats';

export default function Dashboard({ trips, onAddTrip }) {
  const todayTrips = trips.filter((t) => isToday(t.datetime));
  const weekTrips = trips.filter((t) => isThisWeek(t.datetime));
  const monthTrips = trips.filter((t) => isThisMonth(t.datetime));
  const chartData = getDailyData(trips, 7);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tip Tracker</h1>
          <p className="text-text-muted text-sm mt-0.5">Theo dõi thu nhập mỗi ngày</p>
        </div>
        <button
          onClick={onAddTrip}
          className="bg-primary hover:bg-primary-dark text-white w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg shadow-primary/30 transition-all hover:scale-105"
        >
          +
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <StatCard label="Hôm nay" amount={sumTips(todayTrips)} icon="📅" color="indigo" />
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Tuần này" amount={sumTips(weekTrips)} icon="📆" color="emerald" />
          <StatCard label="Tháng này" amount={sumTips(monthTrips)} icon="🗓️" color="amber" />
        </div>
      </div>

      <div className="bg-card rounded-2xl p-4 border border-surface-light">
        <h3 className="text-sm font-semibold text-text-muted mb-3">Xu hướng 7 ngày</h3>
        {chartData.some((d) => d.total > 0) ? (
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="tipGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="date"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />
              <YAxis hide />
              <Tooltip content={<ChartTooltip />} />
              <Area
                type="monotone"
                dataKey="total"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#tipGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[180px] flex items-center justify-center text-text-muted text-sm">
            Chưa có dữ liệu. Hãy thêm chuyến đầu tiên!
          </div>
        )}
      </div>

      <button
        onClick={onAddTrip}
        className="w-full bg-gradient-to-r from-primary to-indigo-400 text-white font-semibold py-4 rounded-2xl text-lg flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all"
      >
        <span className="text-2xl">➕</span> Thêm chuyến
      </button>
    </div>
  );
}
