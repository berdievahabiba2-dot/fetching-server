"use client"

import { useActionState } from "react"
import { createTodo } from "../actions"

const initialState = {
  success:false,
  message:"",
  errors:{}
}
export default function CreateTodo(){
  const [state, formAction, pending]=useActionState(
    createTodo,
    initialState
  )

  return(
    <form action={formAction} className="border p-5 rounded-xl space-y-4">
      <h1 className="text-2xl font-bolt">Create Todo</h1>

      <input type="text"  name="name" placeholder="Todo name" required className="border p-2 w-full"/>
      <input type="text"  name="description" placeholder="Todo description" required className="border p-2 w-full"/>

      <select name="priority" id="" className="border p-2 w-full">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input type="date" name="dueDate" className="border p-2 w-full"/>
      <input type="text" name="userId" placeholder="UserId" className="border p-2 w-full"/>
      <input type="file" name="images" multiple required className="border p-2 w-full" />

      <button type="submit" className="bg-blue-500 text-white p-2 rounded">Add Todo</button>

      <p>{state.message}</p>
    </form>
  )
}