import { api } from "./client";
import type { TodoListItem } from "../types/todo";

export const getItemsByListId = async (listId: number): Promise<TodoListItem[]> =>
  (await api.get(`/api/todolistitems/todolist/${listId}/todolistitems`)).data;

export const createItemsByListId = async (listId: number, payload: {title:string;description:string}[]) =>
  (await api.post(`/api/todolistitems/${listId}`, payload)).data;

export const updateItem = async (id: number, body: { listId: number; title: string; description: string }) =>
  (await api.put(`/api/todolistitems/${id}`, body)).data;

export const deleteItem = async (id: number) => (await api.delete(`/api/todolistitems/${id}`)).data;

export const deleteAllByListId = async (listId: number) =>
  (await api.delete(`/api/todolistitems/${listId}/All`)).data;

export const setCompleted = async (id: number, completed: boolean) =>
  (await api.put(`/api/todolistitems/${id}/status/${completed}`)).data;
