// TaskForm.jsx - Component for adding new tasks
// Easy to modify: Change the form fields or validation here

export default function TaskForm({ title, setTitle, onSubmit, error }) {
  return (
    <form className="inputRow" onSubmit={onSubmit}>
      <label htmlFor="task-title" style={{ position: 'absolute', left: -9999 }}>
        Task title
      </label>
      <input
        id="task-title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What do you need to do?"
        aria-invalid={!!error}
        aria-describedby={error ? "task-error" : undefined}
        maxLength={200}
      />
      <button className="button" type="submit" disabled={!title.trim()}>
        Add
      </button>
      {error && <div id="task-error" className="error-message">{error}</div>}
    </form>
  );
}

