<template>
  <div class="xalt-controls-container">
    <h3>Controls</h3>

    <div class="control-group">
      <label>Target Event ID (Empty = All):</label>
      <input type="text" v-model="targetId" placeholder="e.g. 123" />
    </div>

    <div class="controls-actions">
      <button @click="emitToggle(true)">Show</button>
      <button @click="emitToggle(false)">Hide</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const targetId = ref('')

// This component acts as a remote control.
// It emits a global event that other widgets listen to.
function emitToggle(visible) {
  const event = new CustomEvent('xalt:toggle-asset', {
    detail: {
      visible,
      targetId: targetId.value || null,
    },
    bubbles: true,
    composed: true, // allows event to pass through Shadow DOM boundaries if needed (though we dispatch on window)
  })
  window.dispatchEvent(event)
}
</script>

<style>
.xalt-controls-container {
  border: 2px solid #35495e;
  background-color: #fff;
  padding: 16px;
  font-family: sans-serif;
  border-radius: 8px;
  margin-bottom: 20px;
}

.control-group {
  margin-bottom: 12px;
}

.control-group label {
  display: block;
  font-size: 12px;
  margin-bottom: 4px;
  font-weight: bold;
}

.control-group input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 200px;
}

.controls-actions {
  display: flex;
  gap: 10px;
}

button {
  cursor: pointer;
  padding: 8px 16px;
  background-color: #35495e;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 14px;
}

button:hover {
  background-color: #42b883;
}
</style>
