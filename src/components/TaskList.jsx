import TaskItem from "./TaskItem";

function TaskList({ taskList }) {
  return (
    <div className="bg-blue-500 w-full max-w-2xl p-5 rounded-xl shadow-lg">

      <h1 className="text-4xl font-bold text-center text-white mb-5">
        Task List
      </h1>

      <TaskItem taskList={taskList} />

    </div>
  );
}

export default TaskList;