import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "https://localhost:7027";

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Todolists endpoints
// GET
export const getTodoLists = async () => {
  const { data } = await api.get("/api/todolists");
  return data;
};

// CREATE Todo List
export const createTodoList = async (name: string) => {
  const { data } = await api.post("/api/todolists", { name });
  return data;
};

// Update Todo List
export async function updateTodoList(id: number, name: string) {
  const response = await api.put(`/api/todolists/${id}`, { name });
  return response.data;
}

// Delete Todo List
export async function deleteTodoList(id: number) {
  const response = await api.delete(`/api/todolists/${id}`);
  return response.data;
}

// TodolistItems endpoints
export const getTodoListItems = async () => {
  const { data } = await api.get("/api/todolistitems");
  return data;
};

// TodoListItems (by list ID)
export const getTodoListItemsByListId = async (listId: string | number) => {
  const { data } = await api.get(`api/todolistitems/todolist/${listId}/todolistitems`);
  return data;
};

// Create Todo List Item by List Id
export async function createTodoListItemByListId(
  listId: number,
  payload: { title: string; description: string }[]
) {
  const response = await api.post(`/api/todolistitems/${listId}`, payload);
  return response.data;
}

// Update Todo List Item
export async function updateTodoListItem(id: string, item: { title: string; description: string; listId: number }) {
  const response = await api.put(`/api/todolistitems/${id}`, item);
  return response.data;
}

// Delete Todo List Item
export async function deleteTodoListItem(id: string) {
  const response = await api.delete(`/api/todolistitems/${id}`);
  return response.data;
}

// Delete all items in a list
export async function deleteAllTodoListItems(listId: number) {
  const response = await api.delete(`/api/todolistitems/${listId}/All`);
  return response.data;
}

// Toggle Completed status
export async function setTodoListItemCompleted(id: number, completed: boolean) {
  const res = await api.put(`/api/todolistitems/${id}/status/${completed}`);
  return res.data;
}