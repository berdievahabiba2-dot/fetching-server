
"use server";

import { revalidatePath } from "next/cache";

export async function createTodo(formData: FormData) {
  const response = await fetch(
    "https://to-dos-api.softclub.tj/api/todos",
    {
      method: "POST",
      body: formData,
    }
  );

  const result = await response.json();

  if (!response.ok) {
    return {
      success: false,
      message: result.detail || "Error creating todo",
      errors: result.errors,
    };
  }

  revalidatePath("/");

  return {
    success: true,
    message: "Todo created successfully!",
  };
}

export async function deleteTodo(id: number) {
  const response = await fetch(
    `https://to-dos-api.softclub.tj/api/todos/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    const result = await response.json();

    return {
      success: false,
      message: result.detail || "Error deleting todo",
    };
  }

  revalidatePath("/");

  return {
    success: true,
    message: "Todo deleted successfully!",
  };
}

export async function editTodo(id: number, formData: FormData) {
  const data = {
    name: formData.get("name"),
    description: formData.get("description"),
    priority: formData.get("priority"),
    dueDate: formData.get("dueDate"),
    userId: Number(formData.get("userId")),
  };

  const response = await fetch(
    `https://to-dos-api.softclub.tj/api/todos/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!response.ok) {
    return { message: "Error updating Todo" };
  }

  revalidatePath("/");
  return { message: "Todo updated successfully!" };
}

export async function deleteTodoImage(imageId: number) {
  const response = await fetch(
    `https://to-dos-api.softclub.tj/api/todos/images/${imageId}`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    return { message: "Image not found!" };
  }

  revalidatePath("/");

  return { message: "Image deleted successfully!" };
}

export async function addTodoImages(id: number, formData: FormData) {
  const response = await fetch(
    `https://to-dos-api.softclub.tj/api/todos/${id}/images`,
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    return { message: "Error adding images" };
  }

  revalidatePath("/");

  return { message: "Images added successfully!" };
}

export async function getTodoStats(userId: number) {
  const response = await fetch(
    `https://to-dos-api.softclub.tj/api/todos/stats?userId=${userId}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Failed to get statistics");
  }

  return response.json();
}