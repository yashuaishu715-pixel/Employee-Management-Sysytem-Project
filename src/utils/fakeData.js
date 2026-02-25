import { uid } from './storage'

export const defaultUsers = [
  { id: uid('u'), name: 'Admin', email: 'admin@ems.dev', password: 'Admin@123' }
]

export const seedEmployees = [
  { id: uid('e'), name: 'Arjun R',  email: 'arjun@company.com',  department: 'Engineering', role: 'Frontend Dev', status: 'Active',  salary: 650000 },
  { id: uid('e'), name: 'Meera S',  email: 'meera@company.com',  department: 'HR',          role: 'HR Manager',  status: 'Active',  salary: 520000 },
  { id: uid('e'), name: 'Kiran P',  email: 'kiran@company.com',  department: 'Engineering', role: 'Backend Dev', status: 'On Leave',salary: 700000 },
  { id: uid('e'), name: 'Divya T',  email: 'divya@company.com',  department: 'Design',      role: 'UX Designer', status: 'Active',  salary: 580000 },
  { id: uid('e'), name: 'Rahul G',  email: 'rahul@company.com',  department: 'Sales',       role: 'AE',          status: 'Active',  salary: 480000 }
]
