export const LocalStorageService = {
    get(key, fallbackValue = null) {
        return JSON.parse(localStorage.getItem(key)) || fallbackValue;
    },

    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },

    has(key) {
        const value = localStorage.getItem(key) || null;
        if (!value) return false;
        return true;
    }
}; 