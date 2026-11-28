
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import taskSchema from '@/lib/taskSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const TaskForm = ({ addTask }) => {

    const [message, setMessage] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ resolver: zodResolver(taskSchema) })

    const submit = (data) => {
        addTask(data)
        setMessage('Task added successfully!')
        reset()
    }

    return (
        <div>
            <form onSubmit={handleSubmit(submit)}>

                <input {...register("title")} placeholder="Enter task title" className="border border-gray-300 rounded-md p-2 w-full mb-4" />
                <p>{errors.title?.message}</p>

                <input {...register("description")} placeholder="Enter description" className="border border-gray-300 rounded-md p-2 w-full mb-4" />
                <p>{errors.description?.message}</p>

                <input type="date" {...register("dueDate")} className="border border-gray-300 rounded-md p-2 w-full mb-4" />
                <p>{errors.dueDate?.message}</p>

                <select {...register("status")} className="border border-gray-300 rounded-md p-2 w-full mb-4">
                    <option value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>
                <p>{errors.status?.message}</p>

                <button type="submit">Add Task</button>

            </form>

            <p>{message}</p>
        </div>
    )
}

export default TaskForm
