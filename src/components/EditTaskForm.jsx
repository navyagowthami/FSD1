import { useState, useEffect, useRef } from 'react';

function EditTaskForm({ task, onSubmit, onCancel }) {
  // Get current date/time in local format for datetime-local input
  const getMinDateTime = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const editorRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  });

  useEffect(() => {
    if (task) {
      const date = new Date(task.dueDate);
      const localDateTime = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 16);
      
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        dueDate: localDateTime,
      });

      if (editorRef.current) {
        editorRef.current.innerHTML = task.description || '';
      }
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDescriptionInput = (event) => {
    const html = event.currentTarget.innerHTML;
    setFormData(prev => ({
      ...prev,
      description: html
    }));
  };

  const applyFormat = (command) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(command, false, null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.dueDate) {
      alert('Please fill in title and due date');
      return;
    }

    const selectedDate = new Date(formData.dueDate);
    const now = new Date();
    if (selectedDate < now) {
      alert('Due date cannot be in the past');
      return;
    }

    onSubmit(task._id, formData);
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Edit Task</h2>
      <div className="form-group">
        <label htmlFor="edit-title">Title *</label>
        <input
          type="text"
          id="edit-title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter task title"
        />
      </div>
      <div className="form-group">
        <label>Description</label>
        <div className="rich-text-toolbar">
          <button
            type="button"
            className="rich-btn"
            onClick={() => applyFormat('bold')}
          >
            B
          </button>
          <button
            type="button"
            className="rich-btn"
            onClick={() => applyFormat('italic')}
          >
            I
          </button>
          <button
            type="button"
            className="rich-btn"
            onClick={() => applyFormat('underline')}
          >
            U
          </button>
          <button
            type="button"
            className="rich-btn"
            onClick={() => applyFormat('insertUnorderedList')}
          >
            • List
          </button>
        </div>
        <div
          ref={editorRef}
          className="rich-text-editor"
          contentEditable
          onInput={handleDescriptionInput}
          placeholder="Describe your task with rich text..."
          dangerouslySetInnerHTML={{ __html: formData.description }}
        />
      </div>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="edit-priority">Priority</label>
          <select
            id="edit-priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="edit-dueDate">Due Date *</label>
          <input
            type="datetime-local"
            id="edit-dueDate"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            min={getMinDateTime()}
            required
          />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Update Task</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditTaskForm;
