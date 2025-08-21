import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getItemsByListId, createItemsByListId, updateItem, deleteItem, deleteAllByListId, setCompleted } from "../api/todoItems";

export function useTodoItems(listId: number | null) {
  const qc = useQueryClient();
  const itemsQuery = useQuery({
    queryKey: ["todolistitems", listId],
    queryFn: () => getItemsByListId(listId as number),
    enabled: !!listId,
  });

  const createMut = useMutation({
    mutationFn: ({ title, description }: { title: string; description: string }) =>
      createItemsByListId(listId as number, [{ title, description }]),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolistitems", listId] }),
  });
  const updateMut = useMutation({
    mutationFn: ({ id, title, description }: { id: number; title: string; description: string }) =>
      updateItem(id, { listId: listId as number, title, description }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolistitems", listId] }),
  });
  const deleteMut = useMutation({
    mutationFn: (id: number) => deleteItem(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolistitems", listId] }),
  });
  const deleteAllMut = useMutation({
    mutationFn: () => deleteAllByListId(listId as number),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolistitems", listId] }),
  });
  const setCompletedMut = useMutation({
    mutationFn: ({ id, completed }: { id: number; completed: boolean }) => setCompleted(id, completed),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["todolistitems", listId] }),
  });

  return { ...itemsQuery, createMut, updateMut, deleteMut, deleteAllMut, setCompletedMut };
}
