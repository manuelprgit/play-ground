
export class TextInput extends HTMLElement {

    private styleSheet: CSSStyleSheet = new CSSStyleSheet();

    private inputValue = 'Adios';
 
    private shadow: ShadowRoot;

    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
        this.setStyles();
        this.shadow.adoptedStyleSheets = [this.styleSheet];
    }

    setStyles() {
        this.styleSheet.replaceSync(`
            input {
                padding: 8px;
                border: 1px solid #ccc;
                border-radius: 4px;
                font-size: 16px;
            }
        `);
    }

    static get observedAttributes() {
        return ['value'];
    }

    getValue() {
        return this.inputValue;
    }

    connectedCallback() {
        this.inputValue = this.getAttribute('value') || '';
        this.render();
    }

    private render() {
        if (this.shadowRoot) {

            this.shadowRoot.innerHTML = `
                <input type="text" placeholder="Enter text..." />
            `;

        }
    }

    attributeChangedCallback(name: string, oldValue: string | null, newValue: string | null) {
        if (name === 'value' && oldValue !== newValue) {
            this.inputValue = newValue || '';
            const input = this.shadowRoot?.querySelector('input');
            if (input) {
                (input as HTMLInputElement).value = this.inputValue;
            }
        }
    }

}

customElements.define('text-input', TextInput);