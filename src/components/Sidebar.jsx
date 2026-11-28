
import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
    return (
        <div>
            <div className="w-full sm:w-59 bg-gray-200 p-5 flex flex-col">

                <h2 className="font-bold">Menu</h2>

                <NavLink to="/" className={({ isActive }) => isActive ? "mt-3 text-purple-600 font-bold" : "mt-3"}>
                    Dashboard
                </NavLink>

                <NavLink to="/library" className={({ isActive }) => isActive ? "mt-3 text-purple-600 font-bold" : "mt-3"}>
                    My Library
                </NavLink>

                <NavLink to="/ai-assistant" className={({ isActive }) => isActive ? "mt-3 text-purple-600 font-bold" : "mt-3"}>
                    AI Assistant
                </NavLink>

                <NavLink to="/notes" className={({ isActive }) => isActive ? "mt-3 text-purple-600 font-bold" : "mt-3"}>
                    Notes
                </NavLink>

                <NavLink to="/tasks" className={({ isActive }) => isActive ? "mt-3 text-purple-600 font-bold" : "mt-3"}>
                    Tasks
                </NavLink>

            </div>
        </div>
    )
}

export default Sidebar
