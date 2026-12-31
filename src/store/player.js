import { defineStore } from 'pinia'
import { PLAY_MODE } from '../assets/js/constant.js'
import { shuffle } from '../assets/js/util.js'

export const usePlayerStore = defineStore('player', {
  state: () => ({
    sequenceList: [],
    playlist: [],
    playing: false,
    playMode: PLAY_MODE.sequence,
    currentIndex: 0,
    fullScreen: false,
  }),

  getters: {
    currentSong: state => state.playlist[state.currentIndex] || {},
  },

  actions: {
    selectPlay({ list, index }) {
      if (!list[index]) return
      this.sequenceList = list.slice()
      this.playlist = list.slice()
      this.playMode = PLAY_MODE.sequence
      this.currentIndex = index
      this.playing = true
      this.fullScreen = true
    },

    randomPlay(list) {
      if (!list.length) return
      this.selectPlay({ list, index: 0 })
      this.playlist = shuffle(list)
      this.playMode = PLAY_MODE.random
    },

    changeMode(mode) {
      const id = this.currentSong.id
      this.playlist =
        mode === PLAY_MODE.random ? shuffle(this.sequenceList) : this.sequenceList.slice()
      this.currentIndex = Math.max(
        0,
        this.playlist.findIndex(song => song.id === id)
      )
      this.playMode = mode
    },

    removeSong(song) {
      const index = this.playlist.findIndex(item => item.id === song.id)
      const sequenceIndex = this.sequenceList.findIndex(item => item.id === song.id)
      if (index < 0 || sequenceIndex < 0) return
      this.sequenceList.splice(sequenceIndex, 1)
      this.playlist.splice(index, 1)
      if (!this.playlist.length) {
        this.clearSongList()
      } else if (index < this.currentIndex || this.currentIndex === this.playlist.length) {
        this.currentIndex--
      }
    },

    clearSongList() {
      this.sequenceList = []
      this.playlist = []
      this.currentIndex = 0
      this.playing = false
      this.fullScreen = false
    },

    addSong(song) {
      const index = this.playlist.findIndex(item => item.id === song.id)
      if (index < 0) {
        this.sequenceList.push(song)
        this.playlist.push(song)
      }
      this.currentIndex = index < 0 ? this.playlist.length - 1 : index
      this.playing = true
      this.fullScreen = true
    },

    addSongLyric({ song, lyric }) {
      const track = this.sequenceList.find(item => item.mid === song.mid)
      if (track) track.lyric = lyric
    },
  },
})
