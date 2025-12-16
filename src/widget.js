import { defineCustomElement } from 'vue'
import WidgetRoot from './WidgetRoot.ce.vue'
import ControlsRoot from './ControlsRoot.ce.vue'

// Convert the Vue components into Web Components
const XaltWidget = defineCustomElement(WidgetRoot)
const XaltControls = defineCustomElement(ControlsRoot)

// Register the custom elements with the browser
customElements.define('xalt-widget', XaltWidget)
customElements.define('xalt-controls', XaltControls)

// Export for potential programmatic usage (though mainly used via HTML tag)
export { XaltWidget }

// For CDN/Script tag usage, we don't strictly need to expose a global 'mount' function anymore
// because the browser handles it. But we can leave a helper if needed.
// For now, simply loading this script registers the tag.
window.XaltWidget = {
  // meaningful for debugging or programmatic creation
  tagName: 'xalt-widget',
}
