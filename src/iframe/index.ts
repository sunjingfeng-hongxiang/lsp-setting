export const iframeEnv = window.parent !== window

export let iframeGlobalData: Window['globalData']
try {
  iframeGlobalData = window.parent?.globalData
} catch (error) {
  console.error(error)
}
