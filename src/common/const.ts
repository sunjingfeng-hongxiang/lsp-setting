export const CONFIG = {
  appName: '个例复盘',
  mode: import.meta.env.MODE,
  basePath: import.meta.env.VITE_BASE_PATH,
  baseUrl: import.meta.env.VITE_BASE_URL,
  homeUrl: import.meta.env.VITE_HOME_URL
}

export const showLogo = import.meta.env.MODE !== 'production'
