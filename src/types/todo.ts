export interface TodoList { id: number; name: string; }
export interface TodoListItem {
  id: number;
  listId: number;
  title: string;
  description: string;
  completed: boolean;
}
