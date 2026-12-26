import { defineStore } from "pinia";
import type { ForecastResponse } from "../api/weather/weather.raw";
import { getForecastService } from "../api/weather/weather";

interface State {
    data: ForecastResponse | null,
    status: 'loading' | 'succeeced' | 'failed' | 'idle',
    error: string | null
}

export const useForecastStore = defineStore("forecast", {
    state: (): State => ({
        data: null,
        status: 'idle',
        error: null
    }),
    actions: {
        async loadData (q: string = 'London', units: 'metric' | 'imperial' = 'metric') {
            this.status = 'loading'
            this.error = null

            try {
                const forecast = await getForecastService(q, units);

                if (!forecast?.list?.length) throw new Error("No forecast data");

                this.status = 'succeeced'
                this.data = forecast
            } catch (error) {
                this.status = 'failed'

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