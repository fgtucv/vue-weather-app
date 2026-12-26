import { defineStore } from "pinia";
import type { WeatherResponse, AirQualityResponse, Coord } from "../api/weather/weather.raw";
import { getCurrentWeatherService, getAirQuality } from "../api/weather/weather";

type Status = 'loading' | 'succeeced' | 'failed' | 'idle';

interface State {
    data: WeatherResponse | null,
    status: Status,
    error: string | null,
    air: {
        status: Status,
        error: string | null,
        data: AirQualityResponse | null
    }
}

const AIR_QUALITY_ARRAY = ['Good', 'Fair', 'Moderate', 'Poor', 'Very poor'] as const;

export const useWeatherStore = defineStore('weather', {
    state: (): State => ({
        data: null,
        status: 'idle',
        error: null,
        air: {
            status: 'idle',
            error: null,
            data: null,
        }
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
                void this.loadAirQuality(weather.coord)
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
        },
        async loadAirQuality(coord: Coord) {
            this.air = { status: 'loading', error: null, data: null }
            const request = this.air
            try {
                const air = await getAirQuality(coord);
                if (this.air !== request) return

                if (!air) throw new Error("Data not found");

                this.air.data = air
                this.air.status = 'succeeced'
            } catch (error) {
                if (this.air !== request) return
                this.air.status = "failed"

                if (error instanceof Error) {
                    this.air.error = error.message
                } else if (typeof error === 'string') {
                    this.air.error = error
                } else {
                    this.air.error = "Unknow error"
                }
            }
        }
    },
    getters: {
        getAirQuality (): (typeof AIR_QUALITY_ARRAY )[number] | undefined {
            const aqi = this.air.data?.list[0]?.main.aqi
            return aqi ? AIR_QUALITY_ARRAY[aqi - 1] : undefined
        }
    }
})