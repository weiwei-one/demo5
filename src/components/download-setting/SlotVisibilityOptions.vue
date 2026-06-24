<script setup lang="ts">
const hideTravelLogisticsSlots = defineModel<boolean>('hideTravelLogisticsSlots', {
  required: true,
})
const hideNotAvailableSlots = defineModel<boolean>('hideNotAvailableSlots', { required: true })
const hideNoRegistrationSlots = defineModel<boolean>('hideNoRegistrationSlots', { required: true })
</script>

<template>
  <div class="min-w-0">
    <h3 class="section-title">Slot Visibility</h3>

    <div class="flex flex-col gap-3">
      <el-checkbox v-model="hideTravelLogisticsSlots">
        Hide travel &amp; logistics slots
      </el-checkbox>

      <el-checkbox v-model="hideNotAvailableSlots"> Hide Not Available slots </el-checkbox>

      <el-checkbox v-model="hideNoRegistrationSlots">
        Hide slots with no registrations
      </el-checkbox>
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
