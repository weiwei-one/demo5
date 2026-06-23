<script setup lang="ts">
import { computed, reactive } from 'vue'

type TemplateLang = 'en' | 'zh'

type DownloadSettingForm = {
  template: TemplateLang
  showInternalPresenters: boolean
  showExternalPresenters: boolean
  showClients: boolean
  hideContactDetails: boolean
  hideTravelLogisticsSlots: boolean
  hideNotAvailableSlots: boolean
  hideNoRegistrationSlots: boolean
  selectedDates: string[]
}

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
  selectedDates: ['09 Nov 2025', '10 Nov 2025'],
})

const isAllSelected = computed(() => {
  return props.dates.length > 0 && props.dates.every(date => form.selectedDates.includes(date))
})

function toggleAllDates() {
  form.selectedDates = isAllSelected.value ? [] : [...props.dates]
}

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
      <section class="download-modal" role="dialog" aria-modal="true" aria-labelledby="download-setting-title">
        <header class="download-modal__header">
          <h2 id="download-setting-title" class="download-modal__title">
            Download Setting
          </h2>

          <button class="download-modal__close" type="button" aria-label="Close" @click="emit('close')">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M18.3 5.71a1 1 0 0 0-1.41 0L12 10.59 7.11 5.7A1 1 0 0 0 5.7 7.11L10.59 12l-4.9 4.89a1 1 0 1 0 1.42 1.41L12 13.41l4.89 4.9a1 1 0 0 0 1.41-1.42L13.41 12l4.9-4.89a1 1 0 0 0-.01-1.4Z"
              />
            </svg>
          </button>
        </header>

        <main class="download-modal__body">
          <p class="download-modal__desc">
            Please customize the download file by using following options.
          </p>

          <section class="setting-section">
            <h3 class="setting-section__title">Template</h3>

            <div class="radio-group">
              <label class="radio-option">
                <input v-model="form.template" type="radio" value="en" />
                <span class="radio-option__box"></span>
                <span>English</span>
              </label>

              <label class="radio-option">
                <input v-model="form.template" type="radio" value="zh" />
                <span class="radio-option__box"></span>
                <span>中文</span>
              </label>
            </div>
          </section>

          <div class="divider"></div>

          <section class="two-columns">
            <div class="setting-section setting-section--slot-details">
              <h3 class="setting-section__title">Slot Details</h3>

              <label class="checkbox-option">
                <input v-model="form.showInternalPresenters" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Show Internal Presenter(s)</span>
              </label>

              <label class="checkbox-option">
                <input v-model="form.showExternalPresenters" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Show External Presenter(s)</span>
              </label>

              <label class="checkbox-option">
                <input v-model="form.showClients" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Show Client(s)</span>
              </label>

              <label class="checkbox-option">
                <input v-model="form.hideContactDetails" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Hide Contact Details</span>
              </label>
            </div>

            <div class="vertical-divider"></div>

            <div class="setting-section setting-section--slot-visibility">
              <h3 class="setting-section__title">Slot Visibility</h3>

              <label class="checkbox-option">
                <input v-model="form.hideTravelLogisticsSlots" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Hide travel &amp; logistics slots</span>
              </label>

              <label class="checkbox-option">
                <input v-model="form.hideNotAvailableSlots" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Hide Not Available slots</span>
              </label>

              <label class="checkbox-option">
                <input v-model="form.hideNoRegistrationSlots" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>Hide slots with no registrations</span>
              </label>
            </div>
          </section>

          <div class="divider"></div>

          <section class="setting-section date-section">
            <div class="date-section__header">
              <h3 class="setting-section__title">Select Date</h3>

              <label class="checkbox-option checkbox-option--small select-all">
                <input :checked="isAllSelected" type="checkbox" @change="toggleAllDates" />
                <span class="checkbox-option__box"></span>
                <span>Select All</span>
              </label>
            </div>

            <div class="date-grid">
              <label v-for="date in dates" :key="date" class="checkbox-option">
                <input v-model="form.selectedDates" :value="date" type="checkbox" />
                <span class="checkbox-option__box"></span>
                <span>{{ date }}</span>
              </label>
            </div>
          </section>

          <p class="download-modal__warning">
            这个日期得包括travel类型的，不包括全是Cancelled类型的
          </p>
        </main>

        <footer class="download-modal__footer">
          <button class="btn btn--text" type="button" @click="onCancel">
            Cancel
          </button>

          <button class="btn btn--primary" type="button" @click="onDownload">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M5 20h14a1 1 0 1 0 0-2H5a1 1 0 1 0 0 2Zm7-18a1 1 0 0 0-1 1v9.59L7.7 9.29a1 1 0 1 0-1.4 1.42l5 5a1 1 0 0 0 1.4 0l5-5a1 1 0 0 0-1.4-1.42L13 12.59V3a1 1 0 0 0-1-1Z"
              />
            </svg>
            Download
          </button>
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

.download-modal {
  --primary: #2a408b;
  --primary-highlight: #5065a6;
  --text-main: #4d4d4d;
  --text-regular: #606266;
  --border: #dcdfe6;
  --divider: #eeeeee;

  width: 688px;
  max-width: calc(100vw - 32px);
  background: #ffffff;
  border-top: 8px solid var(--primary);
  border-radius: 8px;
  box-shadow: 0 1px 8px 1px rgb(51 51 51 / 10%);
  overflow: hidden;
  font-family: Lato, "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
  color: var(--text-main);
}

.download-modal__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 32px 24px 8px 32px;
}

.download-modal__title {
  margin: 4px 0 0;
  font-size: 32px;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--text-main);
}

.download-modal__close {
  width: 32px;
  height: 32px;
  padding: 4px;
  border: 0;
  background: transparent;
  color: #666666;
  cursor: pointer;
}

.download-modal__close svg {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.download-modal__body {
  margin: 0 24px;
  padding: 12px;
  border-top: 1px solid #dddddd;
}

.download-modal__desc {
  margin: 0 0 12px;
  font-size: 16px;
  line-height: 1.5;
  color: var(--text-main);
}

.setting-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.setting-section__title {
  margin: 0;
  font-size: 14px;
  font-weight: 900;
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--primary-highlight);
}

.radio-group {
  display: flex;
  align-items: center;
  gap: 24px;
  height: 18px;
}

.radio-option,
.checkbox-option {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 18px;
  font-size: 14px;
  line-height: 1;
  color: var(--text-main);
  cursor: pointer;
  user-select: none;
}

.radio-option input,
.checkbox-option input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.radio-option__box {
  width: 14px;
  height: 14px;
  border: 1px solid var(--border);
  border-radius: 50%;
  background: #ffffff;
  box-sizing: border-box;
}

.radio-option input:checked + .radio-option__box {
  border: 4px solid var(--primary-highlight);
}

.radio-option input:checked ~ span:last-child {
  color: var(--primary);
}

.checkbox-option__box {
  position: relative;
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
  border: 1px solid var(--border);
  border-radius: 2px;
  background: #ffffff;
  box-sizing: border-box;
}

.checkbox-option input:checked + .checkbox-option__box {
  border-color: var(--primary-highlight);
  background: var(--primary-highlight);
}

.checkbox-option input:checked + .checkbox-option__box::after {
  content: "";
  position: absolute;
  left: 5px;
  top: 2px;
  width: 5px;
  height: 9px;
  border: solid #ffffff;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox-option--small {
  min-height: 14px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--primary);
}

.checkbox-option--small .checkbox-option__box {
  width: 14px;
  height: 14px;
  flex-basis: 14px;
}

.checkbox-option--small input:checked + .checkbox-option__box::after {
  left: 4px;
  top: 1px;
  width: 4px;
  height: 7px;
}

.divider {
  height: 1px;
  margin: 16px 0;
  background: var(--divider);
}

.two-columns {
  display: flex;
  align-items: stretch;
  gap: 21px;
}

.setting-section--slot-details {
  width: 253px;
  flex: 0 0 253px;
}

.setting-section--slot-visibility {
  width: 245px;
  flex: 0 0 245px;
}

.vertical-divider {
  width: 1px;
  margin: 4px 0;
  background: var(--divider);
}

.date-section {
  gap: 12px;
}

.date-section__header {
  display: flex;
  align-items: center;
  gap: 29px;
}

.select-all {
  color: var(--primary);
}

.date-grid {
  display: flex;
  flex-wrap: nowrap;
  gap: 12px 38px;
}

.date-grid .checkbox-option {
  width: 107px;
}

.download-modal__warning {
  margin: 18px 0 -2px 111px;
  font-family: Inter, Lato, "PingFang SC", "Microsoft YaHei", Arial, sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: -0.304px;
  color: #ff2c2c;
  white-space: nowrap;
}

.download-modal__footer {
  display: flex;
  justify-content: flex-end;
  padding: 18px 32px 16px;
  border-top: 1px solid var(--divider);
}

.btn {
  height: 32px;
  border-radius: 4px;
  border: 0;
  padding: 4px 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.2;
  text-transform: uppercase;
  cursor: pointer;
  font-family: inherit;
}

.btn--text {
  color: var(--primary);
  background: transparent;
}

.btn--primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 144px;
  margin-left: 16px;
  padding: 0 16px;
  color: #ffffff;
  background: var(--primary);
  border: 1px solid var(--primary);
}

.btn--primary svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

@media (max-width: 720px) {
  .download-modal {
    width: calc(100vw - 32px);
  }

  .two-columns {
    flex-direction: column;
  }

  .vertical-divider {
    width: 100%;
    height: 1px;
  }

  .setting-section--slot-details,
  .setting-section--slot-visibility {
    width: 100%;
    flex-basis: auto;
  }

  .download-modal__warning {
    margin-left: 0;
    white-space: normal;
  }
}
</style>