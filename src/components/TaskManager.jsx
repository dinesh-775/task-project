// TaskManager.jsx

import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

function TaskManager() {
  const [taskList, setTask] = useState([]);

  return (
    <div
      className="bg-gray-300 min-h-screen p-10"
      style={{
        margin: "10px",
        justifyItems: "center",
      }}
    >
      <h1 className="text-4xl font-bold text-red-600 text-center">
        Task Management
      </h1>

      <div className="flex gap-5 pt-10 flex-wrap justify-center">
        
        {/* Add Task Form */}
        <AddTaskForm
          setTask={setTask}
          taskList={taskList}
        />

        {/* Task List */}
        <TaskList taskList={taskList} />
      </div>
    </div>
  );
}

export default TaskManager;