import { AddCard } from "./components/AddCard.js";
import { CardContainer } from "./components/CardsContainer.js";
import { Component } from "./components/Component.js";
import { Header } from "./components/Header.js";
import { Store } from "./core/Store.js";
import { LocalStorageService } from "./services/LocalStorageService.js"
import { getInitialTheme } from "./utils/getInitialTheme.js";

export class App extends Component {
    constructor(selector) {
        super(selector);
        this.store = new Store({
            theme: getInitialTheme(),
            cards: LocalStorageService.get("cards", []),
        });
        this.store.subscribe((prev, next) => {
            if (prev.theme !== next.theme) {
                document.body.setAttribute("data-theme", next.theme);
            }
            if (prev.cards.length !== next.cards.length) {
                new CardContainer("#cards", {
                    cards: next.cards,
                    flipCard: this.handleFlipCard.bind(this),
                }).render();
            }
        })
    }

    template() {
        return `
        <div class="container">
            <div class="header" id="header"></div>
            <div class="add-card" id="addCard"></div>
            <div class="cards" id="cards"></div>
        </div>`;
    }

    handleAddCard({ answer, question }) {
        const newCard = {
            id: Date.now(),
            answer,
            question,
            isFlipped: false,
        };
        const state = this.store.getState();
        const newState = {
            ...state,
            cards: [...state.cards, newCard],
        };
        this.store.setState(newState);
        LocalStorageService.set("cards", newState.cards);
    };

    handleToggleTheme() {
        const state = this.store.getState();
        const newTheme = state.theme === "dark" ? "light" : "dark";
        this.store.setState({ ...state, theme: newTheme });
        LocalStorageService.set("theme", newTheme);
    }

    handleFlipCard(id) {
        const state = this.store.getState();
        const newCards = state.cards.map(card =>
            card.id === id ? { ...card, isFlipped: !card.isFlipped } : card
        );
        this.store.setState({ ...state, cards: newCards });
        LocalStorageService.set("cards", newCards);
    }

    initListeners() {
        const state = this.store.getState();
        if (!LocalStorageService.has("theme")) {
            LocalStorageService.set("theme", state.theme);
        };

        new Header("#header", {
            theme: state.theme,
            toggleTheme: this.handleToggleTheme.bind(this),
        }).render();

        new CardContainer("#cards", {
            cards: state.cards,
            flipCard: this.handleFlipCard.bind(this),
        }).render();

        new AddCard("#addCard", { handleAddCard: this.handleAddCard.bind(this) }).render();

        document.body.setAttribute("data-theme", state.theme);
    }
}