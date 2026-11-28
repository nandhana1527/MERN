
import React, { useEffect, useState } from 'react'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'

function Dashboard() {

    const [tasks, setTasks] = useState([])

    useEffect(() => {
        document.title = "Task Count " + tasks.length
    }, [tasks.length])

    const addTask = (task) => {
        setTasks([...tasks, task])
    }

    return (
        <>
            <h1>Dashboard</h1>

            <p>Task Count: {tasks.length}</p>

            <TaskForm addTask={addTask} />

            <>
                {tasks.map((t, index) => (
                    <TaskCard key={index} {...t} />
                ))}
            </>

        </>
    )
}

export default Dashboard
