const NoteCard = ({ elem, originalIndex, editNote, deleteNote,togglePin }) => {
  return (
    <div className="flex h-52 w-full flex-col rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:w-44">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <h3 className="wrap-break-words text-lg font-bold">
          {elem.title}
        </h3>

        <p className="mt-2 whitespace-pre-wrap wrap-break-words text-sm text-gray-600">
          {elem.detail}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        <button type="button"
        onClick={() => togglePin(originalIndex)}
        className="mb-2 w-full rounded-md bg-yellow-400 py-2 text-sm font-semibold text-black hover:bg-yellow-500"
        >
        {elem.pinned ? 'Unpin':'Pin'}
        </button>
        <button
          type="button"
          onClick={() => editNote(originalIndex)}
          className="flex-1 rounded-md bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Edit
        </button>

        <button
          type="button"
          onClick={() => deleteNote(originalIndex)}
          className="flex-1 rounded-md bg-red-500 py-2 text-sm font-medium text-white hover:bg-red-600"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default NoteCard;