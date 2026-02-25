export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const minLen = (v, n) => (v || '').trim().length >= n
export const req = (v) => (v || '').trim().length > 0

export function validateSignup({ name, email, password }) {
  const errors = {}
  if (!req(name)) errors.name = 'Name is required'
  if (!isEmail(email)) errors.email = 'Valid email required'
  if (!minLen(password, 6)) errors.password = 'Min 6 characters'
  return errors
}

export function validateLogin({ email, password }) {
  const errors = {}
  if (!isEmail(email)) errors.email = 'Valid email required'
  if (!minLen(password, 6)) errors.password = 'Min 6 characters'
  return errors
}

export function validateEmployee(emp) {
  const errors = {}
  if (!req(emp.name)) errors.name = 'Name is required'
  if (!req(emp.email) || !isEmail(emp.email)) errors.email = 'Valid email required'
  if (!req(emp.department)) errors.department = 'Department required'
  if (!req(emp.role)) errors.role = 'Role required'
  if (!req(emp.status)) errors.status = 'Status required'
  return errors
}
