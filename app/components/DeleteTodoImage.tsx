
"use client";

import { useState, useTransition } from "react";
import { deleteTodoImage } from "../actions";

export default function DeleteTodoImage({ id }: { id: number }) {
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function handleImage() {
    startTransition(async () => {
      const result = await deleteTodoImage(id);
      setMessage(result.message);
    });
  }

  return (
    <div>
      <button onClick={handleImage} disabled={pending} className="bg-red-500 text-white px-2 rounded">{pending ? "..." : "X"}</button>

      {message && <p>{message}</p>}
    </div>
  );
}
