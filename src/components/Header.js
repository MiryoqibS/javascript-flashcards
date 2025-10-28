import { Component } from "./Component.js";
import { ToggleTheme } from "./ToggleTheme.js";

export class Header extends Component {
    constructor(selector, { theme, toggleTheme }) {
        super(selector);
        this.theme = theme;
        this.toggleTheme = toggleTheme;
    }

    template() {
        return `
        <h1>Flash Cards</h1>
        <div id="toggleTheme"></div>
        `;
    }

    initListeners() {
        new ToggleTheme("#toggleTheme", {
            theme: this.theme,
            toggleTheme: this.toggleTheme,
        }).render();
    }
}