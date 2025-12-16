import { defineCustomElement } from 'vue'
import ControlsRoot from './ControlsRoot.ce.vue'

const XaltControls = defineCustomElement(ControlsRoot)
customElements.define('xalt-controls', XaltControls)
export { XaltControls }
