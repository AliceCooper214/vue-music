<template>
  <div
    ref="rootRef"
    class="suggest"
    v-loading:[loadingText]="loading"
    v-no-result:[noResultText]="noResult"
  >
    <ul class="suggest-list">
      <li class="suggest-item" v-if="singer" @click="selectSinger(singer)">
        <div class="icon">
          <i class="icon-mine"></i>
        </div>
        <div class="name">
          <p class="text">{{ singer.name }}</p>
        </div>
      </li>
      <li v-for="song in songs" :key="song.mid">
        <component
          :is="song.url ? 'button' : 'a'"
          class="suggest-item song"
          v-bind="
            song.url
              ? { type: 'button' }
              : {
                  href: 'https://y.qq.com/n/ryqq_v2/songDetail/' + encodeURIComponent(song.mid),
                  target: '_blank',
                  rel: 'noopener noreferrer',
                }
          "
          @click="song.url && selectSong(song)"
        >
          <div class="icon">
            <i class="icon-music"></i>
          </div>
          <div class="name">
            <p class="text">{{ song.singer }}-{{ song.name }}</p>
          </div>
          <span v-if="!song.url" class="official">
            {{ song.payPlay > 0 ? 'VIP/付费 · ' : '' }}QQ音乐 ↗
          </span>
        </component>
      </li>
      <div class="suggest-item" v-loading:[loadingText]="pullUpLoading"></div>
    </ul>
  </div>
</template>

<script>
import { ref, watch, computed } from 'vue'
import { search } from '@/service/search'
import { processSongs } from '@/service/song'
import { useInfiniteScroll } from '@vueuse/core'

export default {
  name: 'suggeest',
  props: {
    query: String,
    showSinger: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['select-song', 'select-singer'],
  setup(props, { emit }) {
    const singer = ref(null)
    const songs = ref([])
    const hasMore = ref(false)
    const page = ref(1)
    const loadingText = ref('')
    const noResultText = ref('抱歉，暂无搜索结果')
    const manualLoading = ref(false)

    const loading = computed(() => {
      return hasMore.value && !singer.value && !songs.value.length
    })

    const noResult = computed(() => {
      return !singer.value && !songs.value.length && !hasMore.value
    })

    const rootRef = ref(null)
    const { isLoading: pullUpLoading } = useInfiniteScroll(rootRef, searchMore, {
      distance: 50,
      canLoadMore: () => !!props.query && hasMore.value && !manualLoading.value,
    })

    let requestId = 0
    watch(
      () => props.query,
      async newQuery => {
        if (!newQuery) {
          requestId++
          manualLoading.value = false
          hasMore.value = false
          return
        }
        await searchFirst()
      },
      { immediate: true }
    )

    function searchFirst() {
      if (rootRef.value) rootRef.value.scrollTop = 0
      page.value = 0
      songs.value = []
      singer.value = null
      hasMore.value = true
      noResultText.value = '抱歉，暂无搜索结果'
      return searchMore()
    }

    async function searchMore() {
      if (!hasMore.value) return
      const id = ++requestId
      const query = props.query
      manualLoading.value = true
      try {
        const result = await search(query, page.value + 1, props.showSinger)
        if (id !== requestId) return
        if (!Array.isArray(result?.songs)) {
          noResultText.value = '搜索失败，请稍后重试'
          hasMore.value = false
          return
        }
        const playable = await processSongs(result.songs.filter(song => song.payPlay === 0))
        if (id !== requestId) return
        const byMid = new Map(playable.map(song => [song.mid, song]))
        const items = result.songs.map(song => byMid.get(song.mid) ?? song)
        if (!page.value) singer.value = result.singer
        page.value++
        songs.value = songs.value.concat(items)
        hasMore.value = Boolean(result.hasMore && result.songs.length)
      } finally {
        if (id === requestId) manualLoading.value = false
      }
    }

    function selectSong(song) {
      emit('select-song', song)
    }

    function selectSinger(singer) {
      emit('select-singer', singer)
    }

    return {
      singer,
      songs,
      loadingText,
      noResultText,
      loading,
      noResult,
      rootRef,
      pullUpLoading,
      selectSong,
      selectSinger,
    }
  },
}
</script>

<style lang="scss" scoped>
.suggest {
  height: 100%;
  overflow: hidden auto;
  overscroll-behavior-y: contain;
  scrollbar-width: none;
  .suggest-list {
    padding: 0 30px;
    .song {
      width: 100%;
      border: none;
      background: none;
      padding: 0;
      text-align: left;
      cursor: pointer;
    }
    .official {
      margin-left: 8px;
      color: $color-theme;
      font-size: $font-size-small;
    }
    .suggest-item {
      display: flex;
      align-items: center;
      padding-bottom: 20px;
      .icon {
        flex: 0 0 30px;
        width: 30px;
        [class^='icon-'] {
          font-size: 14px;
          color: $color-text-d;
        }
      }
      .name {
        flex: 1;
        font-size: $font-size-medium;
        color: $color-text-d;
        overflow: hidden;
        .text {
          @include no-wrap();
        }
      }
    }
  }
}
</style>
