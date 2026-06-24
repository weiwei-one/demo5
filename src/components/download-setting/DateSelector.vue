<script setup lang="ts">
import { computed } from 'vue'

const model = defineModel<string[]>({ required: true })
const props = defineProps<{ dates: string[] }>()

const isAllSelected = computed(() => {
  return props.dates.length > 0 && props.dates.every((date) => model.value.includes(date))
})

function toggleAllDates() {
  model.value = isAllSelected.value ? [] : [...props.dates]
}
</script>

<template>
  <div>
    <div class="flex items-center gap-4 mb-3">
      <h3 class="section-title">Select Date</h3>

      <el-checkbox :model-value="isAllSelected" size="small" @change="toggleAllDates">
        Select All
      </el-checkbox>
    </div>

    <el-checkbox-group v-model="model">
      <div class="flex flex-wrap gap-x-4 gap-y-3">
        <el-checkbox v-for="date in dates" :key="date" :value="date" class="mr-0! w-31!">
          {{ date }}
        </el-checkbox>
      </div>
    </el-checkbox-group>
  </div>
</template>

<style scoped>
.section-title {
  font-size: 14px;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  color: #5065a6;
}
</style>
