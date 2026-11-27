
import React, { useEffect } from 'react'
import TaskCard from '../components/TaskCard'

const Dashboard = () => {

  useEffect(() => {
    document.title = 'RecallNest'
  }, [])

  return (
    <div className="flex-1 bg-gray-100 p-5">

      <h1 className="text-2xl font-bold mb-5">
        RecallNest Dashboard
      </h1>

      <h2 className="text-xl font-semibold mb-4">
        My Tasks
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        <TaskCard
          title="Complete React Assignment"
          description="Build a dashboard using React."
          status="Pending"
          dueDate="Today"
        />

        <TaskCard
          title="Learn Tailwind CSS"
          description="Practice Tailwind CSS."
          status="Completed"
          dueDate="Yesterday"
        />

        <TaskCard
          title="Create Task Cards"
          description="Create reusable components."
          status="Pending"
          dueDate="Tomorrow"
        />

      </div>

    </div>
  )
}

export default Dashboard
