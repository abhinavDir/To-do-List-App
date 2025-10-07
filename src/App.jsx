import { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState('');
  const [pos, setPos] = useState('');
  const [delIndex, setDelIndex] = useState('');
  const addTask = () => {
    if(task.trim() === ""){
      alert("Enter a task!");
      return; 
    }

    const newTasks = [...tasks];
    const position = Number(pos);

    if(isNaN(position) || position < 0 || position > newTasks.length){
      newTasks.push(task);
    } else {
      newTasks.splice(position, 0, task);
    }

    setTasks(newTasks);
    setTask('');
    setPos('');
  };

  const del = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
    

  };
   const deleteByIndex = () => {
    const index = Number(delIndex);
    if(isNaN(index) || index < 0 || index >= tasks.length){
      alert("Invalid index!");
      return;
    }
    del(index);
    setDelIndex('');
  };

  return (
    <>
    <div className='container'>
      <h2>TO-Do-List</h2>
      <br/>
     <div className='input-area'>
        <input
         className='input'
        type='text'
        placeholder='Enter the task'
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <input
          className='input'
        type='number'
        placeholder='Enter position'
        value={pos}
        onChange={(e) => setPos(e.target.value)}
      />
      </div>
      <div className='btn1'>
      <button className='btn' onClick={addTask}>Add Task</button>
      
      </div>

        <div className='input-area'>
        <input
          className='input'
          type='number'
          placeholder='Enter index to delete'
          value={delIndex}
          onChange={(e) => setDelIndex(e.target.value)}
        />
        <button className='btn btn-delete' onClick={deleteByIndex}>Delete by Index</button>
      </div>
      <ul className='list'>
        {tasks.map((t, i) => (
          <li  key={i}>
<span>
              <strong>{i}.</strong> {t}
            </span>   
                     <button className='btn2' onClick={() => del(i)}>Delete</button>
          </li>
        ))}
      </ul>
      </div>
    </>
  );
}

export default App;
