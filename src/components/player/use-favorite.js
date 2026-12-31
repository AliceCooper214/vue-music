import { useLibraryStore } from '@/store/library'

export default function useFavorite() {
  const library = useLibraryStore()

  function getFavoriteIcon(song) {
    return library.favoriteList.some(item => item.id === song.id)
      ? 'icon-favorite'
      : 'icon-not-favorite'
  }

  return { getFavoriteIcon, toggleFavorite: library.toggleFavorite }
}
