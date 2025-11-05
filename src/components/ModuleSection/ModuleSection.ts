import { TextInput } from "../TextInput/TextInput";

export class ModuleSection extends HTMLElement {

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        if (this.shadowRoot) {
        this.shadowRoot.innerHTML = `
                <section>
                    <h2>Module Section</h2>
                    <slot></slot>
                </section>
            `;
        }
    }

    get state() {
        return this.getAttribute('data-state');
    }

    set state(value: string | null) {
        if (value) this.setAttribute('data-state', value);
    }

    getWebComponentsInside() {
         const slot = this.shadowRoot?.querySelector('slot');
        
        slot?.assignedElements().forEach(el => {
            
            if (el instanceof ModuleSection) {
                console.log(el.state);
            }

        })

        return Array.from(this.querySelectorAll('*')) as HTMLElement[];
    }

    getInputsValue() {
        const inputs = this.getWebComponentsInside().filter(el => el instanceof TextInput) as TextInput[];
        return inputs.map(input => input.getValue());
    }

}

customElements.define('module-section', ModuleSection);