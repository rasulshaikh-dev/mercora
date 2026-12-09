
export const readStorage = <T>(key: string, fallback: T): T => {
  try {
    if (typeof window === 'undefined') return fallback
    const saved = window.localStorage.getItem(key)
    return saved ? (JSON.parse(saved) as T) : fallback
  } catch {
    return fallback
  }
}

export const writeStorage = <T>(key: string, value: T): void => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, JSON.stringify(value))
    }
  } catch {
    console.error(`Could not save ${key} to local storage.`)
  }
}

export const removeStorage = (key: string): void => {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(key)
    }
  } catch {
    console.error(`Could not remove ${key} from local storage.`)
  }
}
