import { useEffect, useState } from 'react';
import NotesForm from './components/NotesForm';
import NotesList from './components/NotesList';

const App = () => {
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [task, setTask] = useState([]);
  const [search, setSearch] = useState('');
  const [editIndex, setEditIndex] = useState(null);

  // Load saved notes
  useEffect(() => {
    const savedTasks = JSON.parse(
      localStorage.getItem('tasks')
    );

    if (savedTasks) {
      setTask(savedTasks);
    }
  }, []);

  // Save notes whenever task changes
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(task));
  }, [task]);

  // Add or update note
  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() || !detail.trim()) return;

    if (editIndex !== null) {
      const updatedTask = [...task];
      updatedTask[editIndex] = { title, detail };

      setTask(updatedTask);
      setEditIndex(null);
    } else {
      setTask([...task, { title, detail }]);
    }

    setTitle('');
    setDetail('');
  };

  // Delete one note
  const deleteNote = (idx) => {
    setTask(task.filter((_, index) => index !== idx));

    if (editIndex === idx) {
      setTitle('');
      setDetail('');
      setEditIndex(null);
    }
  };

  // Start editing a note
  const editNote = (idx) => {
    setTitle(task[idx].title);
    setDetail(task[idx].detail);
    setEditIndex(idx);
  };

  // Delete all notes
  const clearAllNotes = () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete all notes?'
    );

    if (confirmDelete) {
      setTask([]);
      setTitle('');
      setDetail('');
      setEditIndex(null);
    }
  };

  const togglePin = (idx) =>{
    const updatedTask = task.map((note,index) =>{
      if(index == idx){
        return {
          ...note,
          pinned: !note.pinned,
        };
      }
      return note;
    })
    setTask(updatedTask);
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900 md:flex">
      <NotesForm
        title={title}
        setTitle={setTitle}
        detail={detail}
        setDetail={setDetail}
        submitHandler={submitHandler}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
      />

      <NotesList
        task={task}
        search={search}
        setSearch={setSearch}
        editNote={editNote}
        deleteNote={deleteNote}
        clearAllNotes={clearAllNotes}
        togglePin = {togglePin}
      />
    </div>
  );
};

export default App; 