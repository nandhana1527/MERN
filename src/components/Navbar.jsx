
import React from 'react'

const Navbar = () => {
  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-purple-600">
        RecallNest
      </h1>

      <div className="flex gap-4">
        <button className="text-gray-600">Search</button>
        <button className="text-gray-600">Notifications</button>
        <h2 className="bg-purple-100 text-purple-700 rounded-full px-3 py-1">
          N
        </h2>
      </div>
    </div>
  )
}

export default Navbar
