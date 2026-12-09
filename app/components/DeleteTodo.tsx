"use client"

import { useState, useTransition } from "react"
import { deleteTodo } from "../actions"

export default function DeleteTodo({id}:{id:number}){
  const [message,setMessage]=useState('')
  const [pending, startTransition]=useTransition()

  function handleDelete(){
    startTransition(async()=>{
      const result=await deleteTodo(id)

      setMessage(result.message)
    })    
  }
  return(
    <div>
      <button onClick={handleDelete} disabled={pending} className="bg-red-500 text-white px-4 py-2 rounded">delete</button>
      {message && <p>{message}</p> }
    </div>
  )
}