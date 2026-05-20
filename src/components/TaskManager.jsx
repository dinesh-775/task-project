import { useState } from "react";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

function TaskManager() {
  const [taskList, setTask] = useState([]);

  return (
    <div className="bg-gray-300 min-h-screen p-10 flex justify-center">

      {/* Center container */}
      <div className="w-full max-w-4xl flex flex-col items-center">

        {/* Title */}
        <h1 className="text-4xl font-bold text-red-600 text-center">
          Task Management
        </h1>

        {/* Content area */}
        <div className="flex gap-5 pt-10 flex-wrap justify-center w-full">

          {/* Add Task Form */}
          <AddTaskForm
            setTask={setTask}
            taskList={taskList}
          />

          {/* Task List */}
          <TaskList taskList={taskList} />

        </div>

      </div>
    </div>
  );
}

export default TaskManager;