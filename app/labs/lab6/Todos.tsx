"use client";
import { useEffect, useState } from "react";
import * as client from "./client";
import type { Todo } from "./client";

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const [selected, setSelected] = useState<Todo | null>(null);

  const findAll = async () => setTodos(await client.findAllTodos());
  const findCompleted = async () => setTodos(await client.findCompletedTodos());
  useEffect(() => {
    client.findAllTodos().then(setTodos);
  }, []);

  const create = async () => {
    if (!title.trim()) return;
    const todo = await client.createTodo(title);
    setTodos([...todos, todo]);
    setTitle("");
  };
  const toggle = async (todo: Todo) => {
    const updated = await client.updateTodo({
      ...todo,
      completed: !todo.completed,
    });
    setTodos(todos.map((t) => (t._id === todo._id ? updated : t)));
  };
  const remove = async (id: string) => {
    await client.deleteTodo(id);
    setTodos(todos.filter((t) => t._id !== id));
    if (selected?._id === id) setSelected(null);
  };
  const select = async (id: string) =>
    setSelected(await client.findTodoById(id));

  return (
    <div id="wd-lab6-todos" className="mb-6">
      <h3 className="text-xl font-semibold">Lab 6 todos (Mongoose CRUD)</h3>
      <div className="my-2 flex gap-2">
        <button
          type="button"
          onClick={() => void findAll()}
          className="rounded border px-3 py-1"
        >
          Find all
        </button>
        <button
          type="button"
          onClick={() => void findCompleted()}
          className="rounded border px-3 py-1"
        >
          Find completed
        </button>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New todo"
          className="rounded border px-2"
        />
        <button
          type="button"
          onClick={() => void create()}
          className="rounded bg-green-600 px-3 py-1 text-white"
        >
          Create
        </button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo._id} className="flex items-center gap-2 border-b py-1">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => void toggle(todo)}
            />
            <span
              onClick={() => void select(todo._id)}
              className={`cursor-pointer ${todo.completed ? "line-through text-neutral-500" : ""}`}
            >
              {todo.title}
            </span>
            <button
              type="button"
              onClick={() => void remove(todo._id)}
              className="ms-auto rounded bg-red-600 px-2 text-white"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <p className="mt-2 text-sm">
          Found by id: <b>{selected.title}</b> (
          {selected.completed ? "done" : "not done"})
        </p>
      )}
    </div>
  );
}
