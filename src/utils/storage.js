// Simple typed localStorage helpers
export const getJSON = (key, fallback = null) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
export const setJSON = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}
export const remove = (key) => localStorage.removeItem(key)
export const uid = (prefix = 'id') =>
  `${prefix}_${Math.random().toString(36).slice(2, 10)}`
