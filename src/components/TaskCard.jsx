
import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const TaskCard = ({ title, description, status, dueDate }) => {

  const [taskStatus, setTaskStatus] = useState(status)

  return (
    <Card className="w-full">

      <CardContent className="p-4">

        <h3 className="text-lg font-semibold">
          {title}
        </h3>

        <p className="text-gray-600 mt-2">
          {description}
        </p>

        <div className="flex justify-between items-center mt-4">

          <Badge>{taskStatus}</Badge>

          <span className="text-sm text-gray-500">
            {dueDate}
          </span>

        </div>

        <button
          onClick={() => setTaskStatus(
            taskStatus === 'Pending' ? 'Completed' : 'Pending'
          )}
          className="mt-4 bg-purple-600 text-white px-3 py-2 rounded"
        >
          Change Status
        </button>

      </CardContent>

    </Card>
  )
}

export default TaskCard
