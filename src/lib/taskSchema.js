import { z } from 'zod'

const taskSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    dueDate: z.string().min(1, 'Due date is required'),
    status: z.string().min(1, 'Status is required')
})

export default taskSchema