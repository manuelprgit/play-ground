import { ModuleSection } from "../ModuleSection/ModuleSection";

// customElements.define('main-panel', ModuleSection);

export class MainPanel extends HTMLElement {

    private childElements: HTMLElement[] = [];

    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }


    connectedCallback() {

        this.childElements = Array.from(this.querySelectorAll('module-section')) as ModuleSection[];

        if(this.shadowRoot){
            this.shadowRoot.innerHTML = `
                <main>
                    <h1>Main Panel</h1>
                    <slot></slot>
                </main>
            `;
        }
    }

    getModuleStates(): (string | null)[] {
        const slot = this.shadowRoot?.querySelector('slot');
        
        slot?.assignedElements().forEach(el => {
            
            if (el instanceof ModuleSection) {
                console.log(el.state);
            }

        })

        const stateResult = this.childElements.map(child => (child as ModuleSection).state);
        return stateResult;
    }
    

}

// customElements.define('main-panel', MainPanel);