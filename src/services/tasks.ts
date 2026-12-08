import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from "firebase/firestore";
import { db } from "../firebase";

export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: Timestamp | null;
}

type TaskChanges = Partial<Pick<Task, "title" | "done">>;

const tasksCollection = (uid: string) => collection(db, "users", uid, "tasks");
const taskDoc = (uid: string, id: string) => doc(db, "users", uid, "tasks", id);

// Create
export const createTask = (uid: string, title: string) =>
  addDoc(tasksCollection(uid), { title, done: false, createdAt: serverTimestamp() });

// Read (real-time). Returns the unsubscribe function.
export const subscribeToTasks = (
  uid: string,
  onChange: (tasks: Task[]) => void,
  onError: (error: Error) => void,
) =>
  onSnapshot(
    query(tasksCollection(uid), orderBy("createdAt", "desc")),
    (snapshot) =>
      onChange(snapshot.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Task, "id">) }))),
    onError,
  );

// Update
export const updateTask = (uid: string, id: string, changes: TaskChanges) =>
  updateDoc(taskDoc(uid, id), changes);

// Delete
export const deleteTask = (uid: string, id: string) => deleteDoc(taskDoc(uid, id));
