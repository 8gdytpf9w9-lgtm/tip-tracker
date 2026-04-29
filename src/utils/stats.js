export function isToday(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

export function isThisWeek(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay() + 1);
  startOfWeek.setHours(0, 0, 0, 0);
  return d >= startOfWeek && d <= now;
}

export function isThisMonth(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
}

export function sumTips(trips) {
  return trips.reduce((sum, t) => sum + t.amount, 0);
}

export function formatVND(amount) {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatTime(dateStr) {
  return new Date(dateStr).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getDailyData(trips, days) {
  const result = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    const dateKey = date.toDateString();
    const dayTrips = trips.filter((t) => new Date(t.datetime).toDateString() === dateKey);
    result.push({
      date: date.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' }),
      fullDate: dateKey,
      total: sumTips(dayTrips),
      count: dayTrips.length,
    });
  }
  return result;
}

export function getWeeklyData(trips) {
  const result = [];
  const now = new Date();
  for (let i = 7; i >= 0; i--) {
    const weekStart = new Date(now);
    weekStart.setDate(now.getDate() - i * 7);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);

    const weekTrips = trips.filter((t) => {
      const d = new Date(t.datetime);
      return d >= weekStart && d <= weekEnd;
    });

    result.push({
      week: `T${8 - i}`,
      total: sumTips(weekTrips),
      count: weekTrips.length,
    });
  }
  return result;
}

export function getGoldenHour(trips) {
  if (trips.length === 0) return null;
  const hourMap = {};
  trips.forEach((t) => {
    const h = new Date(t.datetime).getHours();
    if (!hourMap[h]) hourMap[h] = { total: 0, count: 0 };
    hourMap[h].total += t.amount;
    hourMap[h].count += 1;
  });
  let bestHour = null;
  let bestAvg = 0;
  Object.entries(hourMap).forEach(([h, data]) => {
    const avg = data.total / data.count;
    if (avg > bestAvg) {
      bestAvg = avg;
      bestHour = Number(h);
    }
  });
  return bestHour !== null ? `${bestHour}:00 - ${bestHour + 1}:00` : null;
}

export function getBestDay(trips) {
  if (trips.length === 0) return null;
  const dayMap = {};
  trips.forEach((t) => {
    const key = new Date(t.datetime).toDateString();
    if (!dayMap[key]) dayMap[key] = 0;
    dayMap[key] += t.amount;
  });
  let bestDay = null;
  let bestTotal = 0;
  Object.entries(dayMap).forEach(([day, total]) => {
    if (total > bestTotal) {
      bestTotal = total;
      bestDay = day;
    }
  });
  return bestDay
    ? {
        date: new Date(bestDay).toLocaleDateString('vi-VN'),
        total: bestTotal,
      }
    : null;
}

export function getAvgPerTrip(trips) {
  if (trips.length === 0) return 0;
  return sumTips(trips) / trips.length;
}

export function groupTripsByDate(trips) {
  const groups = {};
  trips.forEach((t) => {
    const key = new Date(t.datetime).toDateString();
    if (!groups[key]) groups[key] = [];
    groups[key].push(t);
  });
  return Object.entries(groups)
    .map(([dateStr, trips]) => ({
      dateStr,
      dateLabel: new Date(dateStr).toLocaleDateString('vi-VN', {
        weekday: 'long',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      trips: trips.sort((a, b) => new Date(b.datetime) - new Date(a.datetime)),
    }))
    .sort((a, b) => new Date(b.dateStr) - new Date(a.dateStr));
}

export function filterTripsByPeriod(trips, period) {
  const now = new Date();
  if (period === 'week') {
    const start = new Date(now);
    start.setDate(now.getDate() - now.getDay() + 1);
    start.setHours(0, 0, 0, 0);
    return trips.filter((t) => new Date(t.datetime) >= start);
  }
  if (period === 'month') {
    return trips.filter((t) => {
      const d = new Date(t.datetime);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });
  }
  return trips;
}
