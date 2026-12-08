import { AuthForm } from "./components/AuthForm";
import { TaskList } from "./components/TaskList";
import { useAuth } from "./hooks/useAuth";
import { signOut } from "./services/auth";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <p>Loading...</p>;
  if (!user) return <AuthForm />;

  return (
    <main>
      <header>
        <span>{user.email}</span>
        <button onClick={signOut}>Sign out</button>
      </header>
      <TaskList uid={user.uid} />
    </main>
  );
}
