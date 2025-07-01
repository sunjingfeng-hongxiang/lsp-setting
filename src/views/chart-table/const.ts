//时间列表

export const timeOptions = [
  {
    name: '0-3h',
    key: '03h'
  },
  {
    name: '0-6h',
    key: '06h'
  },
  {
    name: '0-24h',
    key: '24h'
  },
  {
    name: '0-72h',
    key: '72h'
  }
]

export const indicatorOptions = [
  {
    name: '准确率',
    unit: '%',
    label: '(ACC)',
    key: 'acc'
  },
  {
    name: '漏报率',
    unit: '%',
    label: '(PO)',
    key: 'po'
  },
  {
    name: '空报率',
    unit: '%',
    label: '(FAR)',
    key: 'far'
  },
  {
    name: '命中率',
    unit: '%',
    label: '(POD)',
    key: 'pod'
  },
  {
    name: 'TS评分',
    unit: '',
    label: '(TS)',
    key: 'ts'
  }
]

export const preOptions = [
  {
    name: '0.1-2.5mm',
    key: '1'
  },
  {
    name: '2.5-8mm',
    key: '2'
  },
  {
    name: '8-20mm',
    key: '3'
  },
  {
    name: '≥20mm',
    key: '4'
  }
]

export const eleOptions = {
  雷暴: {
    timeOption: timeOptions,
    thrOption: []
  },
  降水: {
    timeOption: timeOptions,
    thrOption: preOptions
  }
}
