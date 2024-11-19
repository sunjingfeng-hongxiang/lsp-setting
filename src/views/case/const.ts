export type ICase = Partial<{
  monitorId: string
  disasterTag: string
  stationName: string
  stationNo: string
  caseStartTime: string
  caseEndTime: string
}>

export const initFilterData = (): {
  stationNoList: string[]
  disasterTags: string[]
  startTime: string
  endTime: string
} => ({
  stationNoList: [],
  disasterTags: [],
  startTime: '',
  endTime: ''
})
