// types/weather.ts
export interface Coord {
  lat: number;
  lon: number;
}

export interface Clouds {
  all: number;
}

export interface Wind {
  speed: number;
  deg: number;
  gust?: number;
}

export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface Rain {
  '3h'?: number;
  '1h'?: number;
}

// --- Current Weather (/data/2.5/weather) ---

export interface CurrentMain {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  humidity: number;
  sea_level?: number;
  grnd_level?: number;
}

export interface CurrentSys {
  country: string;
  sunrise: number;
  sunset: number;
}

export interface WeatherResponse {
  coord: Coord;
  weather: WeatherCondition[];
  base: string;
  main: CurrentMain;
  visibility: number;
  wind: Wind;
  rain?: Rain;
  clouds: Clouds;
  dt: number;
  sys: CurrentSys;
  timezone: number;
  id: number;
  name: string;
  cod: number;
}

// --- Forecast (/data/2.5/forecast) ---

export type ForecastPod = 'n' | 'd';

export interface ForecastCity {
  id: number;
  name: string;
  coord: Coord;
  country: string;
  population: number;
  timezone: number;
  sunrise: number;
  sunset: number;
}

export interface ForecastSys {
  pod: ForecastPod;
}

export interface ForecastItem {
  dt: number;
  main: Record<string, number>;
  weather: WeatherCondition[];
  clouds: Clouds;
  wind: Wind;
  visibility: number;
  pop: number;
  sys: ForecastSys;
  dt_txt: string;
  rain?: Rain;
}

export interface ForecastResponse {
  cod: string;
  message: number;
  cnt: number;
  list: ForecastItem[];
  city: ForecastCity;
}

// AirQuality

export interface AirQualityComponents {
  co: number,
  no: number,
  no2: number,
  o3: number,
  so2: number,
  pm2_5: number,
  pm10: number,
  nh3: number
}

export interface AirQualityItem {
  main: { aqi: 1 | 2 | 3 | 4 | 5 | undefined },
  components: AirQualityComponents,
  dt: number,
}

export interface AirQualityResponse {
  coord: Coord,
  list: AirQualityItem[],
}