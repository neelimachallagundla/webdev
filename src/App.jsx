import { useState } from "react";
import "./App.css";
import { FaEdit } from "react-icons/fa";

export function App() {
const [task, setTask] = useState("");
const [tasks, setTasks] = useState([]);
const [editId, setEditId] = useState(null);

function addTask() {
if (task.trim() === "") return;
const newTask = {
  id: Date.now(),
  text: task,
  completed: false,
};

setTasks([...tasks, newTask]);
setTask("");


}

function clearAll() {
setTasks([]);
}

function startEdit(task) {
setTask(task.text);
setEditId(task.id);
}

function updateTask() {
setTasks(
tasks.map((t) =>
t.id === editId ? { ...t, text: task } : t
)
);
setEditId(null);
setTask("");
}

return ( <div id="center"> <h3>Task Manager</h3>

  <p className="counter">Total tasks: {tasks.length}</p>

  {tasks.length === 0 && <p>No tasks yet</p>}

  <ul>
    {tasks.map((t) => (
      <li key={t.id}>
        {t.text}
        <button className="edit-btn" onClick={() => startEdit(t)}>
        <FaEdit />
        </button>
      </li>
    ))}
  </ul>

  <input className="btnn"
    type="text"
    value={task}
    onChange={(e) => setTask(e.target.value)}
    placeholder="Task Name"
  />

  <button className="btn" onClick={editId ? updateTask : addTask}>
    {editId ? "Update" : "Add"}
  </button>

  {tasks.length > 0 && (
    <button className="btn" onClick={clearAll}>Remove All</button>
  )}
</div>

);
}

export default App;
