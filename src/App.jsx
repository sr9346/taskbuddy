import TaskList from "./TaskList";
import ProgressTracker from "./progressTracker";
import TaskForm from "./taskform";


function App() {
  return (
    <div>
      <h1>TaskBuddy</h1>
      <p>Welcome to TaskBuddy, your personal task management app!</p>
      
      <TaskForm/>
      <TaskList/>
      <progressTracker/>

    </div>
  )

  
  
}

export default App
