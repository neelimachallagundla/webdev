import {useState} from "react";
function TaskInput({addTask}){
    const[task, setTask] = useState("");
    return(
        <div>
            <input
               value = {task}
               onChange={(e)=>setTask(e.target.value)}
               placeholder="Enter task.."
            />
            <button
             onClick = {()=>{addTask(task);
                setTask("");
            }}
            >+</button>
        </div>
    );
}
export default TaskInput;