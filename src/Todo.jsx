import { useState } from "react";

function Todo() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const[edit,setEdit]=useState(null)

  // Add Task
  const addTask = () => {
    if (task.trim() === "") return;
    if(edit!==null){
    const update=[...todos]
    update[edit]=task
    setTodos(update)
    
 
    }
    else{
      setTodos([...todos, task])
    }
    setTask("");
    setEdit(null)
  };

  // Delete Task
  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };
  const handle=(index)=>{
  setTask(todos[index])
  setEdit(index)

  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Todo List</h2>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>{edit!==null?"update":"Add"}</button>

      <ul >
        {todos.map((item, index) => (
          <li key={index} >
            {item}
            <button onClick={() => deleteTask(index)} className="p-4">DELETE</button>
            <button onClick={()=>handle(index)}>EDIT</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;