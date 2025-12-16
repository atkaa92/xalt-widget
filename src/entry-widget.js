import { defineCustomElement } from 'vue'
import WidgetRoot from './WidgetRoot.ce.vue'

const XaltWidget = defineCustomElement(WidgetRoot)
customElements.define('xalt-widget', XaltWidget)
export { XaltWidget }
