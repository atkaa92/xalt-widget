<template>
  <div v-if="mySecretKey === secretKey && isVisible" class="xalt-widget-container">
    <h3>Widget Content</h3>
    <p>eventId: {{ eventId }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  eventId: {
    type: String,
    default: null,
  },
  secretKey: {
    type: String,
    default: null,
  },
})

const mySecretKey = 'xxx'
// Default to hidden until controls allow it
const isVisible = ref(false)

function handleToggle(event) {
  const { visible, targetId } = event.detail || {}

  // If a specific targetId is provided, ignore if it doesn't match our eventId
  if (targetId && targetId !== props.eventId) {
    return
  }

  // Otherwise (global toggle OR match found), update state
  if (typeof visible === 'boolean') {
    isVisible.value = visible
  }
}

onMounted(() => {
  window.addEventListener('xalt:toggle-asset', handleToggle)
})

onUnmounted(() => {
  window.removeEventListener('xalt:toggle-asset', handleToggle)
})
</script>

<style>
/*
  These styles are isolated within the Shadow DOM.
  They won't affect the host page, and the host page's global styles won't affect them
  (mostly, except for inheritable properties).
*/
.xalt-widget-container {
  border: 4px solid #42b883; /* Vue Green to show it's working */
  background-color: #f0f0f0;
  padding: 16px;
  font-family: sans-serif;
  margin-bottom: 8px;
  border-radius: 8px;
}

h3 {
  color: #35495e;
  margin-top: 0;
}
</style>
