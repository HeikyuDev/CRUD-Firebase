import { useEffect, useState, type FormEvent } from "react";
import {
  createTask,
  deleteTask,
  subscribeToTasks,
  updateTask,
  type Task,
} from "../services/tasks";

export function TaskList({ uid }: { uid: string }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => subscribeToTasks(uid, setTasks, (err) => setError(err.message)), [uid]);

  const run = async (action: () => Promise<unknown>) => {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Operation failed");
    }
  };

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    setNewTitle("");
    run(() => createTask(uid, title));
  };

  const saveEdit = (id: string) => {
    const title = editTitle.trim();
    setEditingId(null);
    if (title) run(() => updateTask(uid, id, { title }));
  };

  return (
    <section>
      <form onSubmit={handleCreate}>
        <input
          placeholder="New task"
          value={newTitle}
          maxLength={200}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {error && <p role="alert">{error}</p>}

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => run(() => updateTask(uid, task.id, { done: !task.done }))}
            />
            {editingId === task.id ? (
              <>
                <input
                  value={editTitle}
                  maxLength={200}
                  onChange={(e) => setEditTitle(e.target.value)}
                  autoFocus
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
                  {task.title}
                </span>
                <button
                  onClick={() => {
                    setEditingId(task.id);
                    setEditTitle(task.title);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => run(() => deleteTask(uid, task.id))}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
