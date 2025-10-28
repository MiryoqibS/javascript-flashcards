import { Card } from "./Card.js";
import { Component } from "./Component.js";

export class CardContainer extends Component {
    constructor(selector, { cards, flipCard }) {
        super(selector);
        this.cards = cards;
        this.flipCard = flipCard;
    }

    template() {
        if (this.cards.length === 0) return `<p>Нету карточек</p>`;

        return `${this.cards.map(card => `<div id="card-${card.id}"></div>`).join("")}`;
    }

    initListeners() {
        this.cards.forEach(card => {
            new Card(`#card-${card.id}`, {
                id: card.id,
                question: card.question,
                answer: card.answer,
                isFlipped: card.isFlipped,
                flipCard: this.flipCard,
            }).render();
        });
    }
}