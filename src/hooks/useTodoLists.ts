import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getTodoLists, createTodoList, updateTodoList, deleteTodoList } from "../api/todoLists";

export function useTodoLists() {
  const qc = useQueryClient();
  const listsQuery = useQuery({ queryKey: ["todolists"], queryFn: getTodoLists });

  const createMut = useMutation({
    mutationFn: (name: string) => createTodoList(name),
    onSuccess: () => {qc.invalidateQueries({ queryKey: ["todolists"] })},
  });
  const updateMut = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) => updateTodoList(id, name),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolists"] }),
  });
  const deleteMut = useMutation({
    mutationFn: (id: number) => deleteTodoList(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolists"] }),
  });

  return { ...listsQuery, createMut, updateMut, deleteMut };
}
