export type IRegion = 'FUJIAN' | 'ZHEJIANG' | 'HUNAN'

export const regionOptions: { label: string; value: IRegion }[] = [
  {
    label: '福建',
    value: 'FUJIAN'
  },
  {
    label: '浙江',
    value: 'ZHEJIANG'
  },
  {
    label: '湖南',
    value: 'HUNAN'
  }
]

export const timeOptions = [
  {
    name: '0-3h',
    key: '03h'
  },
  {
    name: '0-12h',
    key: '12h'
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
