import { defineStore } from "pinia";
import type { WeatherResponse, ForecastResponse } from "../api/weather/weather.raw";
import { getCurrentWeatherService } from "../api/weather/weather";

type Weather<T> = {
    data: T | null,
    status: 'loading' | 'succeeced' | 'failed' | 'idle',
    error: string | null
}

interface State {
    current: Weather<WeatherResponse>,
    forecast: Weather<ForecastResponse>
}

export const useWeatherStore = defineStore('weather', {
    state: (): State => ({
        current: {
            data: null,
            status: 'idle',
            error: null,
        },
        forecast: {
            data: null,
            status: 'idle',
            error: null,
        }
    }),
    actions: {
        async loadWeather (q: string = 'London', units: 'metric' | 'imperial' = 'metric') {
            this.current.status = 'loading'

            try {
                const weather: WeatherResponse | null = await getCurrentWeatherService(q, units);

                if (!weather) throw new Error("Data not found");

                this.current.status = 'succeeced'
                this.current.data = weather
            } catch (error) {
                this.current.status = "failed"
                
                if (error instanceof Error) {
                    this.current.error = error.message
                } else if (typeof error === 'string') {
                    this.current.error = error
                } else {
                    this.current.error = "Нeвідомий тип помилки"
                }
            }
        }
    }
})