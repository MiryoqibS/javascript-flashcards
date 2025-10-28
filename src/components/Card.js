import { IconRenderService } from "../services/IconsRenderService.js";
import { Component } from "./Component.js";

export class Card extends Component {
    constructor(selector, { id, question, answer, isFlipped, flipCard }) {
        super(selector);
        this.id = id;
        this.question = question;
        this.answer = answer;
        this.isFlipped = isFlipped;
        this.flipCard = flipCard;
    }

    #formatQuestionText(text) {
        return text.includes("?") ? text : text.concat(" ?")
    }

    template() {
        return `
            <div class="card">
                <div class="card__inner">
                    <div class="card__front">
                        <div class="card__header">
                            <p>Вопрос</p>
                            <div class="card__actions">
                                <button>${IconRenderService.penIcon()}</button>
                                <button>${IconRenderService.trashIcon()}</button>
                            </div>
                        </div>
                        <h3>${this.#formatQuestionText(this.question)}</h3>
                        <span>Чтобы узнать ответь нажмите на кнопку</span>
                        <button id="showAnswerBtn" class="card__button">Узнать ответь</button>
                    </div>

                    <div class="card__back">
                        <p>Ответь</p>
                        <h3>${this.answer}</h3>
                        <button id="hideAnswerBtn" class="card__button">Скрыть ответь</button>
                    </div>
                </div>
            </div>
        `;
    }

    handleShowAnswer() {
        const cardInner = this.$el.querySelector(".card__inner");
        cardInner.classList.add("flipped")
        this.isFlipped = true;
        this.flipCard(this.id);
    }

    handleHideAnswer() {
        const cardInner = this.$el.querySelector(".card__inner");
        cardInner.classList.remove("flipped");
        this.isFlipped = false;
        this.flipCard(this.id);
    }

    initListeners() {
        const showAnswerButton = this.$el.querySelector("#showAnswerBtn");
        const hideAnswerButton = this.$el.querySelector("#hideAnswerBtn");

        showAnswerButton.addEventListener("click", () => this.handleShowAnswer());
        hideAnswerButton.addEventListener("click", () => this.handleHideAnswer());

        const cardInner = this.$el.querySelector(".card__inner");
        if (this.isFlipped) cardInner.classList.add("flipped");
    }
}