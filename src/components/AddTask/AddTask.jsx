import { useState } from "react";
import styles from "./AddTask.module.css";
import { TASK_PRIORITY } from "../../constants";

export const AddTaskModal = ({ closeModal, addTask }) => {
  const [taskTitle, setTaskTitle] = useState();
  const [taskPriority, setTaskPriority] = useState();

  const handleOnClick = () => {
    if (taskPriority && taskTitle) {
      addTask(taskTitle, taskPriority);
    }
  };

  return (
    <div className={styles.backdrop}>
      <div className={styles.modal}>
        <div className={styles.titleContainer}>
          <h3 className={styles.title}>Add Task</h3>
          <span className={styles.closeModal} onClick={closeModal}>
            X
          </span>
        </div>
        <div className={styles.inputGroup}>
          <label className={styles.labelInput} for="taskTitle">
            Task
          </label>
          <input
            type="text"
            id="taskTitle"
            placeholder="Task Title"
            onChange={(e) => setTaskTitle(e.target.value)}
          />
        </div>
        <div className={styles.inputGroup}>
          <div>
            <input
              type="radio"
              id="high"
              name="task_priority"
              value={TASK_PRIORITY.high}
              checked={taskPriority === TASK_PRIORITY.high}
              onChange={() => setTaskPriority(TASK_PRIORITY.high)}
            />
            <label className={styles.labelInput} for="high">
              High
            </label>
          </div>
          <div>
            <input
              type="radio"
              id="medium"
              name="task_priority"
              value={TASK_PRIORITY.medium}
              checked={taskPriority === TASK_PRIORITY.medium}
              onChange={() => setTaskPriority(TASK_PRIORITY.medium)}
            />
            <label className={styles.labelInput} for="medium">
              Medium
            </label>
          </div>
          <div>
            <input
              type="radio"
              id="low"
              name="task_priority"
              value={TASK_PRIORITY.low}
              checked={taskPriority === TASK_PRIORITY.low}
              onChange={() => setTaskPriority(TASK_PRIORITY.low)}
            />
            <label className={styles.labelInput} for="low">
              Low
            </label>
          </div>
        </div>
        <div className={styles.inputGroup}>
          <button onClick={handleOnClick}>Add Task</button>
        </div>
      </div>
    </div>
  );
};
