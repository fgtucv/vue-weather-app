import { defineStore } from "pinia";

type Place = { type: 'id' | 'q' | 'zip', value: string, name: string };

interface State {
    units: 'metric' | 'imperial',
    places: Array<Place> | [],
    theme: 'light' | 'dark',
}

export const useSettingsStore = defineStore('settings', {
    state: (): State => ({
        units: 'metric',
        places: [],
        theme: 'light',
    }),
    actions: {
        setUnits(value: 'metric' | 'imperial') { this.units = value }
    }
})