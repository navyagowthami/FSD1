function Header({ onAddTaskClick }) {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">Student Task Manager</h1>
        <button className="btn btn-primary" onClick={onAddTaskClick}>
          + Add Task
        </button>
      </div>
    </header>
  );
}

export default Header;
