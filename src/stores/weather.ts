import { defineStore } from "pinia";
import type { WeatherResponse } from "../api/weather/weather.raw";
import { getCurrentWeatherService } from "../api/weather/weather";

interface State {
    data: WeatherResponse | null,
    status: 'loading' | 'succeeced' | 'failed' | 'idle',
    error: string | null
}

export const useWeatherStore = defineStore('weather', {
    state: (): State => ({
        data: null,
        status: 'idle',
        error: null,
    }),
    actions: {
        async loadWeather(q: string = 'Kosiv', units: 'metric' | 'imperial' = 'metric') {
            this.status = 'loading'
            this.error = null

            try {
                const weather: WeatherResponse | null = await getCurrentWeatherService(q, units);

                if (!weather) throw new Error("Data not found");

                this.status = 'succeeced'
                this.data = weather
            } catch (error) {
                this.status = "failed"

                if (error instanceof Error) {
                    this.error = error.message
                } else if (typeof error === 'string') {
                    this.error = error
                } else {
                    this.error = "Unknow error"
                }
            }
        }
    }
})