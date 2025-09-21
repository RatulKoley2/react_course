import { useState } from 'react';
import './App.css';

function App() {
  const [allTasks, setAllTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);
  const [inputTask, setInputTask] = useState('');
  const [buttonText, setButtonText] = useState('Add Task');

  const addTask = () => {
    if (inputTask !== '' && !allTasks.includes(inputTask)) {
      setAllTasks([...allTasks, inputTask]);
      setInputTask('');
      setButtonText('Add Task');
    } else {
      if (allTasks.includes(inputTask)) alert('Task already exists!');
      if (inputTask === '') alert('Task cannot be empty');
      setInputTask('');
    }
  };

  const deleteTask = (index) => {
    setAllTasks(allTasks.filter((_, i) => i !== index));
  };

  const completeTask = (index) => {
    const completed = allTasks[index];
    setCompletedTasks([...completedTasks, completed]);
    setAllTasks(allTasks.filter((_, i) => i !== index));
  };

  const editTask = (index) => {
    const taskToEdit = allTasks[index];
    setAllTasks(allTasks.filter((_, i) => i !== index));
    setInputTask(taskToEdit);
    setButtonText('Edit Task');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <div className="app-card">
          {/* Header */}
          <div className="header">
            <div className="header-content">
              <div className="app-icon">📅</div>
              <h1 className="app-title">Task Manager</h1>
            </div>
            <p className="app-subtitle">Stay organized and productive</p>
          </div>

          {/* Input Section */}
          <div className="input-section">
            <div className="input-row">
              <input
                className="task-input"
                type="text"
                value={inputTask}
                onChange={(e) => setInputTask(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="What needs to be done?"
              />
              
              <button className="add-btn" onClick={addTask}>
                <span className="btn-icon">+</span>
                {buttonText}
              </button>
            </div>
          </div>

          {/* Active Tasks */}
          <div className="tasks-section">
            <div className="section-header">
              <div className="section-accent"></div>
              <h2 className="section-title">Active Tasks</h2>
              <div className="task-counter">{allTasks.length}</div>
            </div>

            {allTasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">📝</div>
                <p className="empty-title">No active tasks</p>
                <p className="empty-text">Add a task above to get started!</p>
              </div>
            ) : (
              <div className="task-list">
                {allTasks.map((item, index) => (
                  <div key={index} className="task-item">
                    <span className="task-text">{item}</span>
                    <div className="task-actions">
                      <button
                        className="action-btn complete-btn"
                        onClick={() => completeTask(index)}
                        title="Mark as complete"
                      >
                        ✓
                      </button>
                      <button
                        className="action-btn edit-btn"
                        onClick={() => editTask(index)}
                        title="Edit task"
                      >
                        ✏️
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => deleteTask(index)}
                        title="Delete task"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Completed Tasks */}
          {completedTasks.length > 0 && (
            <div className="tasks-section completed-section">
              <div className="section-header">
                <div className="section-accent completed-accent"></div>
                <h2 className="section-title">Completed</h2>
                <div className="task-counter completed-counter">{completedTasks.length}</div>
              </div>
              <div className="task-list">
                {completedTasks.map((item, index) => (
                  <div key={index} className="task-item completed-task">
                    <div className="completed-icon">✓</div>
                    <span className="task-text">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="footer">
          <p>Made with ❤️ for productivity</p>
        </div>
      </div>
    </div>
  );
}

export default App;