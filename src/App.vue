<script setup lang="ts">
import { ref } from 'vue'
import DownloadSettingModal from './components/DownloadSettingModal.vue'

const visible = ref(true)

function handleDownload(value: any) {
  console.log(value)
}
</script>

<template>
  <button @click="visible = true">Open Modal</button>

  <DownloadSettingModal
    :visible="visible"
    @close="visible = false"
    @cancel="visible = false"
    @download="handleDownload"
  />
</template>