
"use client";

import { useState, useTransition } from "react";
import { addTodoImages } from "../actions";

export default function AddTodoImages({ id }: { id: number }) {
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function handleSubmit(formData: FormData) {
    startTransition(async () => {
      const result = await addTodoImages(id, formData);
      setMessage(result.message);
    });
  }

  return (
    <form action={handleSubmit} className="space-y-2">
      <input type="file" name="images" multiple accept="image/*" required/>
      <button disabled={pending} className="bg-green-600 text-white px-3 py-1 rounded">{pending ? "Adding..." : "+"}</button>
    </form>
  );
}
