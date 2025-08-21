import { api } from "./client";
import type { TodoList } from "../types/todo";
export const getTodoLists = async (): Promise<TodoList[]> => (await api.get("/api/todolists")).data;
export const createTodoList = async (name: string) => (await api.post("/api/todolists", { name })).data;
export const updateTodoList = async (id: number, name: string) => (await api.put(`/api/todolists/${id}`, { name })).data;
export const deleteTodoList = async (id: number) => (await api.delete(`/api/todolists/${id}`)).data;
