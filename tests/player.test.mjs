import assert from 'node:assert/strict'
import test from 'node:test'
import { createPinia, storeToRefs } from 'pinia'
import { usePlayerStore } from '../src/store/player.js'
import { PLAY_MODE } from '../src/assets/js/constant.js'

const tracks = () => [1, 2, 3].map(id => ({ id, mid: String(id) }))

test('切换播放模式保留当前歌曲、歌词和原始顺序', () => {
  const player = usePlayerStore(createPinia())
  const { currentSong } = storeToRefs(player)
  const list = tracks()
  player.selectPlay({ list, index: 1 })
  player.changeMode(PLAY_MODE.random)
  assert.equal(currentSong.value.id, 2)
  player.addSongLyric({ song: currentSong.value, lyric: 'test' })
  player.changeMode(PLAY_MODE.loop)
  assert.equal(currentSong.value.lyric, 'test')
  assert.equal(player.currentIndex, 1)
  assert.deepEqual(
    player.playlist.map(song => song.id),
    [1, 2, 3]
  )
})

test('添加已有歌曲不重复入队，移除前一首和末曲后索引有效', () => {
  const player = usePlayerStore(createPinia())
  const list = tracks()
  player.selectPlay({ list, index: 0 })
  player.addSong(list[2])
  player.removeSong(list[0])
  assert.equal(player.currentSong.id, 3)
  player.removeSong(list[2])
  assert.equal(player.currentSong.id, 2)
  player.removeSong(list[1])
  assert.equal(player.playing, false)
  assert.equal(player.fullScreen, false)
  assert.equal(player.playlist.length, 0)
  assert.equal(player.sequenceList.length, 0)
  assert.equal(list.length, 3)
})

test('随机播放与清空队列不影响其他 Pinia 实例', () => {
  const player = usePlayerStore(createPinia())
  const other = usePlayerStore(createPinia())
  player.randomPlay(tracks())
  assert.equal(player.playMode, PLAY_MODE.random)
  assert.equal(player.playing, true)
  assert.equal(other.playlist.length, 0)
  player.clearSongList()
  player.addSong({ id: 4 })
  assert.equal(player.currentSong.id, 4)
  assert.equal(player.sequenceList.length, 1)
})
