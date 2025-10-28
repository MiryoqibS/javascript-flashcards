export class Component {
    constructor(selector) {
        this.$el = document.querySelector(selector);
    }

    render() {
        this.$el.innerHTML = this.template();
        this.initListeners();
    }

    template() { return `` }
    initListeners() { }
}