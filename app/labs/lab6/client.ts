import axios from "axios";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const LAB6_API = `${HTTP_SERVER}/lab6`;

export type Todo = { _id: string; title: string; completed: boolean };

export const fetchConnectionStatus = async () =>
    (await axios.get(`${LAB6_API}/connection`)).data;

export const findAllTodos = async (): Promise<Todo[]> =>
    (await axios.get(`${LAB6_API}/todos`)).data;
export const findCompletedTodos = async (): Promise<Todo[]> =>
    (await axios.get(`${LAB6_API}/todos?completed=true`)).data;
export const findTodoById = async (id: string): Promise<Todo> =>
    (await axios.get(`${LAB6_API}/todos/${id}`)).data;
export const createTodo = async (title: string): Promise<Todo> =>
    (await axios.post(`${LAB6_API}/todos`, { title })).data;
export const updateTodo = async (todo: Todo): Promise<Todo> =>
    (await axios.put(`${LAB6_API}/todos/${todo._id}`, todo)).data;
export const deleteTodo = async (id: string) =>
    (await axios.delete(`${LAB6_API}/todos/${id}`)).data;