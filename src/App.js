import React, { useState } from 'react';

function App() {
  const [input, setInput] = useState('');
  const [tasks, setTasks] = useState([]);

  function add() {
    if (input.trim() !== '') {
      setTasks([...tasks, input]);
      setInput('');
    }
  }

  function del(index) {
    let updated = tasks.filter((item, i) => i !== index);
    setTasks(updated);
  }

  return (
    <>
    
      <nav className="navbar navbar-dark bg-dark">
        <span className="navbar-brand mb-0 h1">Todo App</span>
      </nav>

      <div className="container mt-5">
        <h2>My Todo List</h2>

        <div className="form-group d-flex">
          <input
            type="text"
            className="form-control mr-2"
            placeholder="Write task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button className="btn btn-primary" onClick={add}>
            Add
          </button>
        </div>

        <ul className="list-group">
          {tasks.map((item, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {item}
              <button className="btn btn-sm btn-danger" onClick={() => del(index)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
