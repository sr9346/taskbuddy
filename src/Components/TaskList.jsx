import React from 'react'

export default function TaskList({tasks, updateTask, deleteTask}) {
  const toggleComplete = (index)=>{
        const updatedTask = {...tasks[index], completed: !tasks[index].completed};
        updateTask(updatedTask, index);
    }
  return (
    <div>
     <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          <div>
          <span>
            <small>
              ({task.priority}, {task.category})
            </small>
          </span>
          </div>

          <div>
            <button onclick = {  ()=> ( toggleComplete (index))}>
               {task.completenn ?  "Undo " : " Complete "}</button>
             <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        </li>
      ))}
     </ul>
    </div>
  )
}

