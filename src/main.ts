import { MainPanel } from "./components/MainPanel/MainPanel";

customElements.define('main-panel', MainPanel);

const mainPanel = document.getElementById('mainPanel') as MainPanel;

if(mainPanel){
    const states = mainPanel.getModuleStates();
    console.log('Module States:', states);
}