import { useEffect } from 'react'
import { useTreeStore } from '@/features/tree/store/treeStore'

const TREE_SYNC_INTERVAL_MS = 8000

export const useTreeSync = () => {
  const loadSharedTree = useTreeStore((state) => state.loadSharedTree)
  const refreshSharedTree = useTreeStore((state) => state.refreshSharedTree)

  useEffect(() => {
    let ignore = false

    const loadTree = async () => {
      await loadSharedTree()
      if (ignore) return
    }

    void loadTree()

    const intervalId = window.setInterval(() => {
      void refreshSharedTree()
    }, TREE_SYNC_INTERVAL_MS)

    const handleFocus = () => {
      void refreshSharedTree()
    }

    window.addEventListener('focus', handleFocus)

    return () => {
      ignore = true
      window.clearInterval(intervalId)
      window.removeEventListener('focus', handleFocus)
    }
  }, [loadSharedTree, refreshSharedTree])
}
