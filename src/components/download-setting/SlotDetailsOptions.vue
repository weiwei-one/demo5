<script setup lang="ts">
const showInternalPresenters = defineModel<boolean>('showInternalPresenters', { required: true })
const showExternalPresenters = defineModel<boolean>('showExternalPresenters', { required: true })
const showClients = defineModel<boolean>('showClients', { required: true })
const hideContactDetails = defineModel<boolean>('hideContactDetails', { required: true })
</script>

<template>
  <div class="min-w-0">
    <h3 class="section-title">Slot Details</h3>

    <div class="flex flex-col gap-3">
      <el-checkbox v-model="showInternalPresenters"> Show Internal Presenter(s) </el-checkbox>

      <el-checkbox v-model="showExternalPresenters"> Show External Presenter(s) </el-checkbox>

      <el-checkbox v-model="showClients"> Show Client(s) </el-checkbox>

      <el-checkbox v-model="hideContactDetails"> Hide Contact Details </el-checkbox>
    </div>
  </div>
</template>

<style scoped>
.section-title {
  margin-bottom: calc(var(--spacing) * 3);
  font-size: 14px;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  color: #5065a6;
}
</style>
