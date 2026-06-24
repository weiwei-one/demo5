<script setup lang="ts">
import type { TemplateLang } from './types'

const model = defineModel<TemplateLang>({ required: true })

const options = [
  { label: 'English', value: 'en' as const },
  { label: '中文', value: 'zh' as const },
]
</script>

<template>
  <div>
    <h3 class="section-title">Template</h3>

    <el-radio-group v-model="model">
      <el-radio v-for="opt in options" :key="opt.value" :value="opt.value">
        {{ opt.label }}
      </el-radio>
    </el-radio-group>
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
