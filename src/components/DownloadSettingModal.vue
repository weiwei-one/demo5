<script setup lang="ts">
import { reactive } from 'vue'
import { Download } from '@element-plus/icons-vue'
import type { DownloadSettingForm } from './download-setting/types'
import TemplateSelector from './download-setting/TemplateSelector.vue'
import SlotDetailsOptions from './download-setting/SlotDetailsOptions.vue'
import SlotVisibilityOptions from './download-setting/SlotVisibilityOptions.vue'
import DateSelector from './download-setting/DateSelector.vue'

const props = withDefaults(
  defineProps<{
    visible: boolean
    dates?: string[]
  }>(),
  {
    dates: () => [
      '09 Nov 2025',
      '10 Nov 2025',
      '13 Nov 2025',
      '14 Nov 2025',
      '16 Nov 2025',
      '18 Nov 2025',
    ],
  },
)

const emit = defineEmits<{
  close: []
  cancel: []
  download: [value: DownloadSettingForm]
}>()

const form = reactive<DownloadSettingForm>({
  template: 'en',
  showInternalPresenters: false,
  showExternalPresenters: false,
  showClients: false,
  hideContactDetails: false,
  hideTravelLogisticsSlots: false,
  hideNotAvailableSlots: false,
  hideNoRegistrationSlots: false,
  selectedDates: [],
})

function onCancel() {
  emit('cancel')
  emit('close')
}

function onDownload() {
  emit('download', { ...form, selectedDates: [...form.selectedDates] })
}
</script>

<template>
  <Teleport to="body">
    <div v-if="visible" class="download-modal-mask">
      <section
        class="download-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-setting-title"
      >
        <!-- Header -->
        <header class="flex items-start justify-between px-6 pb-2 pt-6">
          <h2 id="download-setting-title" class="modal-title">Download Setting</h2>

          <button
            class="flex size-8 cursor-pointer items-center justify-center border-0 bg-transparent p-1 text-[#666]"
            type="button"
            aria-label="Close"
            @click="emit('close')"
          >
            <svg class="size-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.42 1.41L12 13.41l4.89 4.9a1 1 0 0 0 1.41-1.42L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4Z"
              />
            </svg>
          </button>
        </header>

        <!-- Body -->
        <main class="border-t border-[#eeeeee]">
          <div class="px-6 py-3">
            <p class="mb-3 text-base leading-normal text-[#4d4d4d]">
              Please customize the download file by using following options.
            </p>

            <!-- Template -->
            <TemplateSelector v-model="form.template" />

            <el-divider class="my-4! border-[#eeeeee]!" />

            <!-- Slot Details & Slot Visibility -->
            <div class="flex gap-5.25 max-md:flex-col">
              <SlotDetailsOptions
                v-model:show-internal-presenters="form.showInternalPresenters"
                v-model:show-external-presenters="form.showExternalPresenters"
                v-model:show-clients="form.showClients"
                v-model:hide-contact-details="form.hideContactDetails"
              />

              <el-divider
                class="m-0! w-px! h-auto! border-[#eeeeee]! max-md:w-full! max-md:h-px!"
                direction="vertical"
              />

              <SlotVisibilityOptions
                v-model:hide-travel-logistics-slots="form.hideTravelLogisticsSlots"
                v-model:hide-not-available-slots="form.hideNotAvailableSlots"
                v-model:hide-no-registration-slots="form.hideNoRegistrationSlots"
              />
            </div>

            <el-divider class="my-4! border-[#eeeeee]!" />

            <!-- Date Selector -->
            <DateSelector v-model="form.selectedDates" :dates="props.dates" />
          </div>
        </main>

        <!-- Footer -->
        <footer class="flex justify-end border-t border-[#eeeeee] px-6 py-4">
          <el-button text class="text-[#606266]!" @click="onCancel">Cancel</el-button>

          <el-button type="primary" class="ml-4! min-w-36!" @click="onDownload">
            <el-icon class="size-4!">
              <Download />
            </el-icon>
            Download
          </el-button>
        </footer>
      </section>
    </div>
  </Teleport>
</template>

<style scoped>
.download-modal-mask {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgb(0 0 0 / 24%);
}

.modal-title {
  margin: 0;
  font-size: 32px;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  color: #4d4d4d;
}

.download-modal {
  --el-color-primary: #2a408b;
  --el-color-primary-light-3: #5065a6;
  --el-color-primary-light-5: #7a8abe;
  --el-color-primary-light-7: #b0bbd9;
  --el-color-primary-light-8: #cdd5e7;
  --el-color-primary-light-9: #e8ebf4;
  --el-color-primary-dark-2: #1e2d62;

  width: 688px;
  max-width: calc(100vw - 32px);
  background: #ffffff;
  border-top: 8px solid #2a408b;
  border-radius: 8px;
  box-shadow: 0 1px 8px 1px rgb(51 51 51 / 10%);
  overflow: hidden;
  font-family: Lato, 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
  color: #4d4d4d;
}
</style>
