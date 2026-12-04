import NoteCard from './NotesCard';

const NotesList = ({
  task,
  search,
  setSearch,
  editNote,
  deleteNote,
  clearAllNotes,
  togglePin,
}) => {
  const filteredTasks = task
    .map((elem, index) => ({ ...elem, originalIndex: index }))
    .filter((elem) =>
      elem.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="border-t border-gray-300 p-6 md:w-1/2 md:border-l md:border-t-0 md:p-10">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Recent Notes</h1>

        {task.length > 0 && (
          <button
            type="button"
            onClick={clearAllNotes}
            className="rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-600 active:scale-95"
          >
            Clear All
          </button>
        )}
      </div>

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mt-4 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      />

      <div className="mt-6 flex flex-wrap gap-4">
        {filteredTasks.map((elem) => (
          <NoteCard
            key={elem.originalIndex}
            elem={elem}
            originalIndex={elem.originalIndex}
            editNote={editNote}
            deleteNote={deleteNote}
            togglePin={togglePin}
          />
        ))}

        {filteredTasks.length === 0 && (
          <p className="mt-4 text-gray-500">
            {task.length === 0
              ? 'No notes yet. Add your first note!'
              : 'No notes found.'}
          </p>
        )}
      </div>
    </div>
  );
};

export default NotesList;