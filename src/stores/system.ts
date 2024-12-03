type IState = {
  dark: boolean
  embedded: boolean
}
type IGetters = {}
type IActions = {}

export const useSystemStore = defineStore<string, IState, IGetters, IActions>('system', {
  state: () => ({
    dark: false,
    embedded: false
  }),
  getters: {},
  actions: {}
})
