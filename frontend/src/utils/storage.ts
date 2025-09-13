// Utility functions for localStorage operations

export const safeGetItem = (key: string): string | null => {
  try {
    const item = localStorage.getItem(key)
    if (item === 'undefined' || item === 'null') {
      localStorage.removeItem(key)
      return null
    }
    return item
  } catch (error) {
    console.error(`Error getting item from localStorage:`, error)
    return null
  }
}

export const safeSetItem = (key: string, value: string): boolean => {
  try {
    localStorage.setItem(key, value)
    return true
  } catch (error) {
    console.error(`Error setting item in localStorage:`, error)
    return false
  }
}

export const safeParseJSON = <T>(jsonString: string | null): T | null => {
  if (!jsonString) return null
  
  try {
    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Error parsing JSON:', error)
    return null
  }
}

export const clearAuthData = () => {
  try {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  } catch (error) {
    console.error('Error clearing auth data:', error)
  }
}
