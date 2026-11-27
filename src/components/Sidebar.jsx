
import React from 'react'

const Sidebar = () => {
  return (
    <div className="bg-white w-full sm:w-60 sm:min-h-screen shadow-md p-4 sm:p-5">

      <h2 className="text-lg font-bold mb-4 sm:mb-6">
        Menu
      </h2>

      <ul className="flex flex-wrap gap-4 sm:flex-col sm:gap-0 sm:space-y-5">

        <li className="text-purple-600 font-semibold cursor-pointer">
          Dashboard
        </li>

        <li className="text-gray-600 cursor-pointer">
          My Library
        </li>

        <li className="text-gray-600 cursor-pointer">
          AI Assistant
        </li>

        <li className="text-gray-600 cursor-pointer">
          Notes
        </li>

        <li className="text-gray-600 cursor-pointer">
          Tasks
        </li>

      </ul>

    </div>
  )
}

export default Sidebar
