// TaskItem.jsx - Component for displaying a single task
// Easy to modify: Change how tasks look by editing this file

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <span className={`itemTitle ${task.completed ? 'completed' : ''}`}>
        {task.title}
      </span>
      <button 
        className="deleteBtn" 
        onClick={() => onDelete(task.id)}
        aria-label={`Delete task "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}

