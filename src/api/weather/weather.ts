import { api } from "../axios";
import type { WeatherResponse, ForecastResponse } from "./weather.raw";

const appid = import.meta.env.VITE_API_KEY;

export async function getCurrentWeatherService
    (q: string, units: 'metric' | 'imperial'): Promise<WeatherResponse> {

    const { data } = await api.get<WeatherResponse>('/weather', {
        params: { q, units, appid }
    })

    return data;
}

export async function getForecastService
    (q: string, units: 'metric' | 'imperial'): Promise<ForecastResponse> {

    const { data } = await api.get<ForecastResponse>('/forecast', {
        params: { q, units, appid }
    })

    return data;
}