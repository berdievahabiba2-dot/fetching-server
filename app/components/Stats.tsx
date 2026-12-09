
import { getTodoStats } from "../actions";

export default async function Stats({ userId }: { userId: number }) {
  const stats = await getTodoStats(userId);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-6">

      <div className="bg-blue-100 p-5 rounded-xl">
        <h2>Total</h2>
        <p className="text-xl font-bold">{stats.total}</p>
      </div>

      <div className="bg-green-100 p-5 rounded-xl">
        <h2>Completed</h2>
        <p className="text-xl font-bold">{stats.completed}</p>
      </div>

      <div className="bg-yellow-100 p-5 rounded-xl">
        <h2>Active</h2>
        <p className="text-xl font-bold">{stats.active}</p>
      </div>

      <div className="bg-red-100 p-5 rounded-xl">
        <h2>Overdue</h2>
        <p className="text-xl font-bold">{stats.overdue}</p>
      </div>

      <div className="bg-gray-100 p-5 rounded-xl col-span-2 md:col-span-4">
        <h2 className="font-bold mb-3">By Priority</h2>

        <p>Low: {stats.byPriority.low}</p>
        <p>Medium: {stats.byPriority.medium}</p>
        <p>High: {stats.byPriority.high}</p>
      </div>

    </div>
  );
}
