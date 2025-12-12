import { useState } from "react";
import "./App.css";
import { Task } from "./components/Task/Task";
import { AddTaskModal } from "./components/AddTask/AddTask";
import { TASK_STATUS } from "./constants";

function App() {
  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  // const [openConfirmationModal, setOpenConfirmationModal] = useState(false);

  const closeModal = () => {
    setOpenModal(false);
  };
  const addTask = (taskTitle, taskPriority) => {
    const ms = new Date().getMilliseconds();

    const tasksCpy = [...tasks];
    tasksCpy.push({
      key: ms.toString(),
      title: taskTitle,
      priority: taskPriority,
      status: TASK_STATUS.incomplete,
      createdAt: new Date().toISOString(),
    });

    setTasks(tasksCpy);
    setOpenModal(false);
  };

  const deleteTask = (taskKey) => {
    if (confirm("Do you want to delete the task?")) {
      const tasksCpy = [...tasks].filter((task) => task.key !== taskKey);
      setTasks(tasksCpy);
    }
  };

  const completeTask = (taskKey) => {
    const tasksCpy = [...tasks];
    const completeTaskIndex = tasksCpy.findIndex(
      (task) => task.key === taskKey
    );

    const newTaskStatus =
      tasksCpy[completeTaskIndex].status === TASK_STATUS.incomplete
        ? TASK_STATUS.complete
        : TASK_STATUS.incomplete;

    tasksCpy[completeTaskIndex] = {
      ...tasksCpy[completeTaskIndex],
      status: newTaskStatus,
    };
    setTasks(tasksCpy);
  };

  return (
    <>
      <header className="header">
        <h2>Task Manager</h2>
        <button onClick={() => setOpenModal(true)}>Add task</button>
      </header>
      <div className="dataContainer">
        <p>
          {tasks.length ? `Created Tasks: ${tasks.length}` : "No created task"}
        </p>
      </div>
      {tasks.length > 0 && (
        <div className="tasksContainer">
          {tasks.map((task) => (
            <Task
              task={task}
              key={task.key}
              deleteTask={deleteTask}
              completeTask={completeTask}
            />
          ))}
        </div>
      )}

      {openModal && <AddTaskModal closeModal={closeModal} addTask={addTask} />}
    </>
  );
}

export default App;
