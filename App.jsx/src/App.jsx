
import React, {useState}from "react"
import './App.css'

function App(){
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState ([]);
  const addTask = () => {
    if (inputValue.trim()=== "")return;
    setTasks([...tasks, inputValue])
    setInputValue("")
  }
  const deleteTask= (indexToDelete) => {
    const newTasks = tasks.filter ((_, index) =>index !== indexToDelete);
    setTasks(newTasks);
  };
  
  return (
    <div className="app-container">
      <h1>TaskMaster</h1>
   
    {}
    <div className="input-group">
      <input type="text"
      placeholder="Enter a task..." 
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask}> Add Task </button>
    </div>
    {  }
    <ul>
      {tasks.map((task, index) =>(
        <li key={index}> 
        {task}
        <button className="delete-btn"
        onClick={() => deleteTask (index)}>Delete</button>
        </li>
      ))}
    </ul>
    <p>You have {tasks.length}pending tasks</p>
     </div>
  )

}
export default App