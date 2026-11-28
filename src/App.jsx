
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Library from './pages/Library'
import AIAssistant from './pages/AIAssistant'
import Notes from './pages/Notes'
import Tasks from './pages/Tasks'

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <div className="flex">

                <Sidebar />

                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/ai-assistant" element={<AIAssistant />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/tasks" element={<Tasks />} />
                </Routes>

            </div>

        </BrowserRouter>
    )
}

export default App
