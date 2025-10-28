import { Component } from "./Component.js";

export class ToggleTheme extends Component {
    constructor(selector, { theme, toggleTheme }) {
        super(selector);
        this.theme = theme;
        this.toggleTheme = toggleTheme;
    }

    template() {
        return `
        <button id="toggleThemeBtn" class="toggle-theme">
            <span />
        </button>
        `;
    }

    initListeners() {
        const toggleThemeButton = this.$el.querySelector("#toggleThemeBtn");
        toggleThemeButton.addEventListener("click", this.toggleTheme);
    }
}