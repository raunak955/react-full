const NotesForm = ({
  title,
  setTitle,
  detail,
  setDetail,
  submitHandler,
  editIndex,
  setEditIndex,
}) => {
  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col gap-4 p-6 md:w-1/2 md:p-10"
    >
      <h1 className="mb-2 text-2xl font-bold">
        {editIndex !== null ? 'Edit Note' : 'Add Notes'}
      </h1>

      <input
        type="text"
        placeholder="Enter notes heading"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      />

      <textarea
        placeholder="Enter details"
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
        className="h-36 w-full resize-none rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      />

      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 active:scale-95"
      >
        {editIndex !== null ? 'Update Note' : 'Add Note'}
      </button>

      {editIndex !== null && (
        <button
          type="button"
          onClick={() => {
            setTitle('');
            setDetail('');
            setEditIndex(null);
          }}
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 hover:bg-gray-50"
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
};

export default NotesForm;