import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import { EmployeesProvider } from './context/EmployeesContext.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <EmployeesProvider>
          <App />
        </EmployeesProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
