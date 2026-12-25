import { defineStore } from "pinia";
import type { ForecastResponse } from "../api/weather/weather.raw";

interface State {
    data: ForecastResponse | null,
    status: 'loading' | 'succeeced' | 'failed' | 'idle',
    error: string | null
}

const useForecastStore = defineStore("forecast", {
    state: (): State => ({
        data: null,
        status: 'idle',
        error: null
    })
})