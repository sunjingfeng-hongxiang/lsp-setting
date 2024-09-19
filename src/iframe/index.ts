export const iframeEnv = window.top !== window

export let iframeGlobalData: Window['globalData']
try {
  iframeGlobalData = window.top?.globalData
} catch (error) {
  console.error(error)
}
