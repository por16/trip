import { ref } from 'vue'

export function useCurrentPage(defaultPage = 'greeting') {
  const currentPage = ref(localStorage.getItem('page') || defaultPage)

  const setPage = (page: string) => {
    currentPage.value = page
    localStorage.setItem('page', page)
  }

  return {
    currentPage,
    setPage,
  }
}
