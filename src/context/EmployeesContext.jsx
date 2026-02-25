import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { getJSON, setJSON, uid } from '../utils/storage'
import { seedEmployees } from '../utils/fakeData'

const EmployeesContext = createContext(null)
export const useEmployees = () => useContext(EmployeesContext)

const EMP_KEY = 'ems_employees'

export function EmployeesProvider({ children }) {
  const [employees, setEmployees] = useState(() => {
    const existing = getJSON(EMP_KEY, null)
    if (existing && existing.length) return existing
    setJSON(EMP_KEY, seedEmployees)
    return seedEmployees
  })

  useEffect(() => setJSON(EMP_KEY, employees), [employees])

  const addEmployee = (emp) => setEmployees(prev => [...prev, { ...emp, id: uid('e') }])
  const updateEmployee = (id, patch) =>
    setEmployees(prev => prev.map(e => (e.id === id ? { ...e, ...patch } : e)))
  const deleteEmployee = (id) => setEmployees(prev => prev.filter(e => e.id !== id))

  const value = useMemo(() => ({ employees, addEmployee, updateEmployee, deleteEmployee }), [employees])
  return <EmployeesContext.Provider value={value}>{children}</EmployeesContext.Provider>
}
