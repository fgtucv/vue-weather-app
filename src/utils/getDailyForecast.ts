import type { ForecastItem, ForecastResponse } from '../api/weather/weather.raw'
import { getIconName } from './getIconName'

const dateLabel = new Intl.DateTimeFormat('uk-UA', {
  weekday: 'short', day: 'numeric', timeZone: 'UTC',
})

export function getDailyForecast({ list, city }: ForecastResponse) {
  // Group by calendar day in the forecast city's local time.
  const groups = new Map<number, ForecastItem[]>()
  for (const item of list) {
    const day = Math.floor((item.dt + city.timezone) / 86400)
    const group = groups.get(day)
    if (group) group.push(item)
    else groups.set(day, [item])
  }

  const today = Math.floor((Date.now() / 1000 + city.timezone) / 86400)
  const days = [...groups].slice(0, 5).map(([day, items]) => {
    const noon = day * 86400 + 43200 - city.timezone
    const sample = items.reduce((a, b) => Math.abs(a.dt - noon) <= Math.abs(b.dt - noon) ? a : b)
    return {
      day: day === today ? 'Сьогодні' : dateLabel.format(day * 86400000),
      condition: getIconName(sample.weather[0].icon),
      low: Math.round(Math.min(...items.map(i => i.main.temp_min ?? i.main.temp))),
      high: Math.round(Math.max(...items.map(i => i.main.temp_max ?? i.main.temp))),
    }
  })

  const min = Math.min(...days.map(day => day.low))
  const max = Math.max(...days.map(day => day.high))
  const range = max - min || 1
  return days.map(day => ({
    ...day,
    start: (day.low - min) / range * 96 + '%',
    width: 4 + (day.high - day.low) / range * 96 + '%',
  }))
}
