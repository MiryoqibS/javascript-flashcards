import { LocalStorageService } from "../services/LocalStorageService.js";

export const getInitialTheme = () => {
    const savedTheme = LocalStorageService.get("theme");
    if (savedTheme) return savedTheme;
    const prefersDarkTheme = window.matchMedia("(prefers-color-scheme: dark)")
    if (prefersDarkTheme.matches) return "dark";
    const hours = new Date().getHours();
    return hours < 6 || hours > 18 ? "dark" : "light"
};