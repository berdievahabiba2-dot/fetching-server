import AddTodoImages from "./components/AddTodoImages"
import CreateTodo from "./components/CreateTodo"
import DeleteTodo from "./components/DeleteTodo"
import DeleteTodoImage from "./components/DeleteTodoImage"
import EditTodo from "./components/EditTodo"
import Stats from "./components/Stats"

async function Home() {
  const response=await fetch("https://to-dos-api.softclub.tj/api/todos")

  const user=await response.json()
  const todos = user.data;
  const userId = todos[0]?.owner?.id;
  return(
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Todo</h1>
      {userId && <Stats userId={userId} />}
      <CreateTodo/>
      <div className="overflow-x-auto">
        <table className="w-full  border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200">
              <th className="border p-3">Name</th>
              <th className="border p-3">Description</th>
              <th className="border p-3">Priority</th>
              <th className="border p-3">Statys</th>
              <th className="border p-3">Due Date</th>
              <th className="border p-3">Owner</th>
              <th className="border p-3">Images</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {user.data.map((todo:any)=>(
              <tr className="text-center">
                <td className="border p-3">{todo.name}</td>
                <td className="border p-3">{todo.description}</td>
                <td className="border p-3">{todo.priority}</td>
                <td className="border p-3">{todo.isCompleted ? "Completed" : "Not Completed"}</td>
                <td className="border p-3">{todo.dueDate || "No Date"}</td>
                <td className="border p-3">{todo.owner?.name || "No owner"}</td>
                <td className="border p-3">
                  <div className="flex gap-2 justify-center">
                     {todo.images?.map((image: any) => (
                 <div key={image.id}>
                 <img src={image.url} alt="Todo" className="w-12 h-12" />
                 <DeleteTodoImage id={image.id} />
              </div>
            ))}
              <AddTodoImages id={todo.id} />

                  </div>
                </td>
                <td className="border p-3"><div className="flex gap-2 justify-center"><EditTodo todo={todo} /><DeleteTodo id={todo.id} /></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
  
}
export default Home