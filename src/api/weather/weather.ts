import { api } from "../axios";
import type { WeatherResponse } from "./weather.raw";

const appid = import.meta.env.VITE_API_KEY;

export async function getCurrentWeatherService
    (q: string, units: 'metric' | 'imperial'): Promise<WeatherResponse> {

    const { data } = await api.get<WeatherResponse>('/weather', {
        params: { q, units, appid }
    })

    return data;
}