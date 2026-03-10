
import { useState, useEffect } from 'react';
import './App.css';

function getInitialTasks() {
  try {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function App() {
  const [tasks, setTasks] = useState(getInitialTasks);
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (input.trim() === '') return;
    setTasks([...tasks, { text: input, id: Date.now() }]);
    setInput('');
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="container">
      <h1>Task Master</h1>
      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new task..."
        />
        <button onClick={addTask}>Add</button>
      </div>
      <ul className="task-list">
        {tasks.length === 0 && <li>No tasks yet!</li>}
        {tasks.map(task => (
          <li key={task.id}>
            {task.text}
            <button className="remove" onClick={() => removeTask(task.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p className="instructions">
        Tasks are saved in your browser and will survive a full restart.<br/>
        (Uses <code>localStorage</code> with <code>JSON.stringify</code> and <code>JSON.parse</code>.)
      </p>
    </div>
  );
}

export default App;
