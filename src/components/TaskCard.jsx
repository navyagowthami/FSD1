function TaskCard({ task, onToggleComplete, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getPriorityClass = (priority) => {
    return `priority-badge priority-${priority}`;
  };

  const isOverdue = () => {
    if (task.completed) return false;
    return new Date(task.dueDate) < new Date();
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''} ${isOverdue() ? 'overdue' : ''}`}>
      <div className="task-card-header">
        <div className="task-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggleComplete(task._id)}
            id={`task-${task._id}`}
          />
          <label htmlFor={`task-${task._id}`}></label>
        </div>
        <h3 className="task-title">{task.title}</h3>
        <span className={getPriorityClass(task.priority)}>
          {task.priority.toUpperCase()}
        </span>
      </div>
      {task.description && (
        <div
          className="task-description rich-text-content"
          dangerouslySetInnerHTML={{ __html: task.description }}
        />
      )}
      <div className="task-card-footer">
        <span className={`task-due-date ${isOverdue() ? 'overdue-text' : ''}`}>
          📅 {formatDate(task.dueDate)}
        </span>
        <div className="task-actions">
          <button
            className="btn btn-icon"
            onClick={() => onEdit(task)}
            title="Edit task"
          >
            ✏️
          </button>
          <button
            className="btn btn-icon btn-danger"
            onClick={() => onDelete(task._id)}
            title="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
