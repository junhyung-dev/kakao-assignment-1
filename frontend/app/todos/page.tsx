import { getTodos } from "../actions";
import TodoListClient from "./TodoListClient";

// Todo 목록 페이지 – Server Component

export default async function TodosPage() {
  const todos = await getTodos();

  return <TodoListClient initialTodos={todos} />;
}
