import React, { useEffect, useState } from "react";
import { getTasks, addTask, deleteTask } from "./Api/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  const handleAdd = async () => {
    if (!taskInput) return;
    await addTask(taskInput);
    setTaskInput("");
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  return (
    <section className="p-6 max-w-md mx-auto bg-gray-100 rounded shadow mt-10">
      {/* HEADING */}
      <h1 className="text-3xl text-center font-bold mb-5"> Task Manger </h1>

      <div className="flex mb-4">
        <input
          type="text"
          placeholder="Enter task..."
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          className="flex-1 p-2 border rounded-l"
        />
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded-r"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
      <ul>
        {tasks.length === 0 && (
          <p className="text-center"> No Task added Yet. </p>
        )}
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between text-center p-3 mb-2 bg-white shadow rounded"
          >
            {task.title}
            <button
              className="bg-red-500 text-white px-2 py-0.5 rounded"
              onClick={() => handleDelete(task.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default App;
