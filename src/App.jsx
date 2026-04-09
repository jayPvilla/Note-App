import { useState } from 'react'
import './App.css'
import AddNote from './components/AddNote'
import NoteCatalog from './components/NoteCatalog';

function App() {

  const [notes, set_note] = useState(() => {

    const saved = localStorage.getItem('note');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  let [filter, set_filter] = useState("All");
  
  const filterednote = notes.filter(task => {
    if (filter === "All") return true;
    return task.status === filter;
  });

  return (
    <>
      <div className='page'>
        <div className='container'>
          <AddNote notes={notes} set_note={set_note}/>
          <NoteCatalog notes={notes} set_note={set_note}/>
        </div>
      </div>
    </>
  )
}

export default App
