import {useState} from "react";
import TaskInput from "./components/TaskInput";
import "./index.css";
import { Button } from "bootstrap";
function App(){
  const[tasks, setTasks] = useState([]);
  const addTask = (task)=>{
    if(task.trim() === "")return;
    setTasks([...tasks, task]);
  };
  const deleteTask = (indexToDelete)=>{
    setTasks(tasks.filter((_, index) => index!== indexToDelete));
  };
  return(
    <div id="base">
      <h1>Task Tracker</h1>
      <TaskInput addTask={addTask}/>
      <ul>
       {tasks.map((task,index) => (
       <li key={index}>
        {task}
        <button onClick={()=>deleteTask(index)}>🗑️</button> 
       </li>
       ))}
      </ul>
    </div>
  );
}
export default App;








