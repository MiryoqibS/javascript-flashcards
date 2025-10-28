export class Store {
    constructor(initialValue = {}) {
        this.state = initialValue;
        this.listeners = [];
    }

    getState() {
        return this.state;
    }

    setState(newState) {
        const prevState = structuredClone(this.state);
        this.state = structuredClone(newState);
        this.listeners.forEach(fn => fn(prevState, this.state));
    }

    subscribe(fn) {
        this.listeners.push(fn);
    }
}