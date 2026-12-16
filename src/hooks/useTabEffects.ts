import { useEffect } from 'react'

const AWAY_TITLE = '👀 Come back, I wasn’t done'

export function useTabEffects() {
  // Doosre tab me jaane par title badal jaye
  useEffect(() => {
    const original = document.title

    const onChange = () => {
      document.title = document.hidden ? AWAY_TITLE : original
    }

    document.addEventListener('visibilitychange', onChange)
    return () => {
      document.removeEventListener('visibilitychange', onChange)
      document.title = original
    }
  }, [])
}