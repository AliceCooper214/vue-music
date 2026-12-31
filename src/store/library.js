import { defineStore } from 'pinia'
import { FAVORITE_KEY, PLAY_KEY, SEARCH_KEY } from '@/assets/js/constant'
import { load, save, remove, clear, saveAll } from '@/assets/js/array-store'
import { processSongs } from '@/service/song'

export const useLibraryStore = defineStore('library', {
  state: () => ({
    favoriteList: load(FAVORITE_KEY),
    playHistory: load(PLAY_KEY),
    searchHistory: load(SEARCH_KEY),
  }),

  actions: {
    async refreshSongs() {
      const refresh = async (field, key) => {
        const original = this[field]
        if (!original.length) return
        const updated = await processSongs(original.map(song => ({ ...song })))
        // 刷新期间用户可能已修改列表，网络失败时也保留原记录。
        if (original !== this[field] || !updated.length) return
        const byId = new Map(updated.map(song => [song.id, song]))
        this[field] = original.map(song => byId.get(song.id) ?? song)
        saveAll(this[field], key)
      }
      await Promise.all([refresh('favoriteList', FAVORITE_KEY), refresh('playHistory', PLAY_KEY)])
    },

    toggleFavorite(song) {
      const matches = item => item.id === song.id
      this.favoriteList = this.favoriteList.some(matches)
        ? remove(FAVORITE_KEY, matches)
        : save(song, FAVORITE_KEY, matches, 100)
    },

    savePlay(song) {
      this.playHistory = save(song, PLAY_KEY, item => item.id === song.id, 200)
    },

    saveSearch(query) {
      this.searchHistory = save(query, SEARCH_KEY, item => item === query, 200)
    },

    deleteSearch(query) {
      this.searchHistory = remove(SEARCH_KEY, item => item === query)
    },

    clearSearch() {
      this.searchHistory = clear(SEARCH_KEY)
    },
  },
})
