export const OPEN_WEATHER_TO_METEOCONS = {
  // Ясне небо
  '01d': 'clear-day',
  '01n': 'clear-night',

  // Малохмарно
  '02d': 'partly-cloudy-day',
  '02n': 'partly-cloudy-night',

  // Хмарно
  '03d': 'cloudy',
  '03n': 'cloudy',

  // Суцільна хмарність
  '04d': 'overcast-day',
  '04n': 'overcast-night',

  // Дрібний дощ / злива
  '09d': 'partly-cloudy-day-drizzle',
  '09n': 'partly-cloudy-night-drizzle',

  // Дощ
  '10d': 'partly-cloudy-day-rain',
  '10n': 'partly-cloudy-night-rain',

  // Гроза
  '11d': 'thunderstorms-day',
  '11n': 'thunderstorms-night',

  // Сніг
  '13d': 'partly-cloudy-day-snow',
  '13n': 'partly-cloudy-night-snow',

  // Туман / серпанок
  '50d': 'mist',
  '50n': 'mist',
} as const

export type OpenWeatherIconCode = keyof typeof OPEN_WEATHER_TO_METEOCONS
export type MeteoconName = (typeof OPEN_WEATHER_TO_METEOCONS)[OpenWeatherIconCode]

function isIconCode(code: string): code is OpenWeatherIconCode {
  return Object.prototype.hasOwnProperty.call(OPEN_WEATHER_TO_METEOCONS, code)
}

export function getIconName(code: string): MeteoconName {
  return isIconCode(code) ? OPEN_WEATHER_TO_METEOCONS[code] : 'cloudy'
}
