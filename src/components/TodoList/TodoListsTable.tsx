import AddListForm from "./AddListForm";
import TodoListRow from "./TodoListRow";
import { useTodoLists } from "../../hooks/useTodoLists";

type Props = {
  selectedListId: number | null;
  onSelect: (id: number | null) => void;
};

export default function TodoListsTable({ selectedListId, onSelect }: Props) {
  const {
    data: lists = [],
    isLoading,
    createMut,
    updateMut,
    deleteMut,
  } = useTodoLists();

  if (isLoading) return <p>Loading Todo Lists...</p>;
  const hasLists = lists.length > 0;

  return (
    <div className="container">
      <h2>Todo Lists</h2>

      <AddListForm lists={lists} onAdd={(name) => createMut.mutate(name)} />

      {!hasLists && (
        <p style={{ opacity: 0.85, padding: "0.5rem 0" }}>
          No lists yet. Create your first list above.
        </p>
      )}

      {hasLists && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th style={{ width: 180 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {lists.map((l: any) => (
              <TodoListRow
                key={l.id}
                list={l}
                lists={lists}
                selected={selectedListId === l.id}
                onSelect={(id: number) => onSelect(id)} // ok: onSelect accepts number|null
                onUpdate={(id: number, name: string) => updateMut.mutate({ id, name })}
                onDelete={(id: number) => {
                  if (selectedListId === id) onSelect(null);
                  deleteMut.mutate(id);
                }}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
