import { Component } from "./Component.js";

export class AddCard extends Component {
    constructor(selector, { handleAddCard }) {
        super(selector);
        this.answer = "";
        this.question = "";
        this.handleAddCard = handleAddCard;
    }

    template() {
        return `
            <input id="cardQuestionInput" type="text" placeholder="Введите вопрос карточки..."/>
            <input id="cardAnswerInput" type="text" placeholder="Введите ответь карточки..."/>
            <button id="addCardBtn">Добавить</button>
        `;
    }

    initListeners() {
        const cardQuestionInput = this.$el.querySelector("#cardQuestionInput");
        const cardAnswerInput = this.$el.querySelector("#cardAnswerInput");
        const addCardBtn = this.$el.querySelector("#addCardBtn");

        cardQuestionInput.addEventListener("change", (e) => {
            this.question = e.target.value;
        });

        cardAnswerInput.addEventListener("change", (e) => {
            this.answer = e.target.value;
        });

        addCardBtn.addEventListener("click", () => {
            this.handleAddCard({
                answer: this.answer,
                question: this.question,
            });

            cardQuestionInput.value = "";
            cardAnswerInput.value = "";
            this.answer = "";
            this.question = "";
        });
    }
}