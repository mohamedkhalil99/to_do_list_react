import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [toDo, setToDo] = useState([])

  const inputRef = useRef()

  const handleAddToDo = () => {
    const text = inputRef.current.value;
    const newItem = {text, completed: false}
    setToDo([...toDo, newItem])
    inputRef.current.value = '';    
  }

  const handleCompleteToDo = (index) => {
    const toDoCopy = [...toDo];
    toDoCopy[index].completed = !toDoCopy[index].completed;
    setToDo(toDoCopy);
  }

  const handleDeleteToDo = (index) => {
    const toDoCopy = [...toDo];
    toDoCopy.splice(index, 1);
    setToDo(toDoCopy);    
  }

  return (
    <>
      {/* Container */}
      <div className='container'>
        {/* Header */}
        <h1>To Do List</h1>
        {/* List */}
        <ul>
          {toDo.map((item, index) => (
            <li key={index} className={item.completed ? 'done' : ''}>
              <span className="task-text" onClick={() => handleCompleteToDo(index)}>{item.text}</span>
              <span className="delete" onClick={() => handleDeleteToDo(index)}>✖</span>
            </li>
          ))}
        </ul>
        {/* Input */}
        <input ref={inputRef} placeholder='Add An Item Here...' />
        {/* Add Button */}
        <button onClick={handleAddToDo}>Add</button>
      </div>
      {/* Footer */}
      <footer className="footer"><p>To Do List © 2025 | Created by <span>Shan</span></p></footer>
    </>
  );
}

export default App;