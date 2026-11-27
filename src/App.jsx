
import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      <div className="flex flex-col sm:flex-row">

        <Sidebar />

        <Dashboard />

      </div>

    </div>
  )
}

export default App
