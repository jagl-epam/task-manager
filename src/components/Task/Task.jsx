import { TASK_PRIORITY, TASK_STATUS } from "../../constants";
import styles from "./Task.module.css";

export const Task = ({ task, deleteTask, completeTask }) => {
  const { key, title, priority, status } = task;

  const taskClass = () => {
    if (status === TASK_STATUS.complete)
      return `${styles.task} ${styles.complete}`;
    else
      switch (priority) {
        case TASK_PRIORITY.high:
          return `${styles.task} ${styles.highPriority}`;
        case TASK_PRIORITY.medium:
          return `${styles.task} ${styles.mediumPriority}`;
        case TASK_PRIORITY.low:
          return `${styles.task} ${styles.lowPriority}`;
        default:
          return styles.task;
      }
  };
  const labelClass = () => {
    switch (priority) {
      case TASK_PRIORITY.high:
        return `${styles.label} ${styles.highPriorityLabel}`;
      case TASK_PRIORITY.medium:
        return `${styles.label} ${styles.mediumPriorityLabel}`;
      case TASK_PRIORITY.low:
        return `${styles.label} ${styles.lowPriorityLabel}`;
      default:
        return styles.label;
    }
  };

  const handleCompleteTask = () => {
    completeTask(key);
  };

  return (
    <div className={taskClass()}>
      {status === TASK_STATUS.complete && (
        <div className={styles.completedLine} />
      )}
      <div className={styles.titleContainer}>
        <input type="checkbox" onClick={handleCompleteTask} />
        <h3 className={styles.title}>{title}</h3>
      </div>
      <div className={styles.actions}>
        <span className={labelClass()}>{priority}</span>
        <button className={styles.delete} onClick={() => deleteTask(key)}>
          X
        </button>
      </div>
    </div>
  );
};
