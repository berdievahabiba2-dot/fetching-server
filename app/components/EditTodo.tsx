
"use client";

import { useState } from "react";
import { editTodo } from "../actions";

export default function EditTodo({ todo }: any) {
  const [open, setOpen] = useState(false);

  async function handleSubmit(formData: FormData) {
    const result = await editTodo(todo.id, formData);
    alert(result.message);
    setOpen(false);
  }

  return (
    <div>
      <button onClick={() => setOpen(!open)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>

      {open && (
        <form action={handleSubmit} className="p-3 space-y-2">
          <input name="name" defaultValue={todo.name} required className="border p-2 w-full"/>
          <textarea name="description" defaultValue={todo.description} required className="border p-2 w-full"/>
          <select name="priority" defaultValue={todo.priority} className="border p-2 w-full">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input type="date" name="dueDate" defaultValue={todo.dueDate?.slice(0, 10)} className="border p-2 w-full"/>
          <input type="number" name="userId" defaultValue={todo.userId} required className="border p-2 w-full"/>
          <button className="bg-green-600 text-white p-2 rounded">Save</button>
        </form>
      )}
    </div>
  );
}
