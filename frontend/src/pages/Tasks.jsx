import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/api";
import Navbar from "../components/Navbar";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      alert("Failed to load tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await API.post("/tasks", { title, priority });
      setTitle("");
      setPriority("Medium");
      fetchTasks();
    } catch (error) {
      alert("Failed to create task");
    }
  };

  const toggleComplete = async (id, completed) => {
    try {
      await API.patch(`/tasks/${id}`, {
        completed: !completed,
      });
      fetchTasks();
    } catch (error) {
      alert("Failed to update task");
    }
  };

  return (
    <>
      <Navbar />

      {/* Animated Main Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-3xl mx-auto mt-10 bg-white p-6 rounded-lg shadow"
      >
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          My Tasks
        </h2>

        {/* Create Task */}
        <form
          onSubmit={createTask}
          className="flex gap-3 mb-6"
        >
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 transition text-white px-5 rounded"
          >
            Add
          </button>
        </form>

        {/* Task List */}
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">
            No tasks found
          </p>
        ) : (
          <ul className="space-y-4">
            {tasks.map((task) => (
              <motion.li
                key={task._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-center border rounded p-4 hover:shadow transition"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {task.title}
                  </p>
                  <span className="text-sm text-gray-500">
                    {task.priority}
                  </span>
                </div>

                <button
                  onClick={() =>
                    toggleComplete(task._id, task.completed)
                  }
                  className={`px-4 py-1 rounded text-white transition ${
                    task.completed
                      ? "bg-gray-500 hover:bg-gray-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  {task.completed ? "Undo" : "Complete"}
                </button>
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
    </>
  );
}

export default Tasks;

