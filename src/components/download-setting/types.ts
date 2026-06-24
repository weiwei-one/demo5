export type TemplateLang = 'en' | 'zh'

export interface DownloadSettingForm {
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
