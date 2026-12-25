import { defineStore } from "pinia";

type Status = 'searching' | 'idle'

interface State {
    query: string,
    type: 'id' | 'q' | 'zip',
    status: Status,
}

export const useSearchStore = defineStore('search', {
    state: (): State => ({
        query: '',
        type: 'q',
        status: 'idle'
    }),
    actions: {
        setQuery (value: string) {
            if(value.length === 0) return;
            this.query = value
        },
        setStatus(value: Status) {
            this.status = value
        }
    }
});