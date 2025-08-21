import { useEffect, useMemo, useRef, useState } from "react";
import { useTodoItems } from "../../hooks/useTodoItems";
import AddItemForm from "./AddItemForm";
import BulkActionsBar from "./BulkActionsBar";
import TodoItemRow from "./TodoItemRow";

type Props = { listId: number };

export default function TodoItemsTable({ listId }: Props) {
  const {
    data: items = [],
    isLoading,
    createMut,
    updateMut,
    deleteMut,
    deleteAllMut,
    setCompletedMut,
  } = useTodoItems(listId);

  // Selection (container concern)
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const headerCheckboxRef = useRef<HTMLInputElement>(null);

  // Reset selection when list or item count changes
  useEffect(() => setSelectedIds(new Set()), [listId, items.length]);

  const allIds = useMemo(() => items.map((i: any) => i.id), [items]);
  const allSelected = items.length > 0 && allIds.every((id) => selectedIds.has(id));
  const someSelected = selectedIds.size > 0 && !allSelected;

  useEffect(() => {
    if (headerCheckboxRef.current) headerCheckboxRef.current.indeterminate = someSelected;
  }, [someSelected, allSelected]);

  const toggleRowSelect = (id: number) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const toggleSelectAll = () =>
    setSelectedIds(() => (allSelected ? new Set() : new Set(allIds)));

  // Bulk actions
  const selectedArray = useMemo(() => Array.from(selectedIds), [selectedIds]);

  const bulkComplete = (completed: boolean) => {
    // fire-and-forget each; hooks already invalidate on success
    Promise.all(selectedArray.map((id) => setCompletedMut.mutateAsync({ id, completed }))).finally(
      () => setSelectedIds(new Set())
    );
  };

  const bulkDelete = () => {
    Promise.all(selectedArray.map((id) => deleteMut.mutateAsync(id))).finally(() =>
      setSelectedIds(new Set())
    );
  };

  if (isLoading) return <p>Loading Todo List Items...</p>;

  return (
    <div className="container">
      <h3>Todo List Items</h3>

      {/* Create + Delete all */}
      <AddItemForm
        items={items}
        onAdd={(title, description) => createMut.mutate({ title, description })}
      />
      {items.length > 0 && (
        <button
          className="delete-button"
          disabled={deleteAllMut.isPending}
          style={{ marginLeft: "0.5rem" }}
          onClick={() => {
            if (confirm("Are you sure you want to delete ALL items in this list?")) {
              deleteAllMut.mutate();
            }
          }}
        >
          {deleteAllMut.isPending ? "Deleting..." : "Delete All Items"}
        </button>
      )}

      {/* Bulk actions */}
      <BulkActionsBar
        count={selectedIds.size}
        disabled={setCompletedMut.isPending || deleteMut.isPending}
        onComplete={() => bulkComplete(true)}
        onIncomplete={() => bulkComplete(false)}
        onDelete={bulkDelete}
      />

      {/* Table */}
      <table className="fixed">
        <thead>
          <tr>
            <th className="col-checkbox">
              <input
                ref={headerCheckboxRef}
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                title={allSelected ? "Unselect all" : "Select all"}
                aria-label={allSelected ? "Unselect all" : "Select all"}
              />
            </th>
            <th className="col-title">Title</th>
            <th className="col-desc">Description</th>
            <th className="col-complete">Completed</th>
            <th className="col-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item: any) => (
            <TodoItemRow
              key={item.id}
              item={item}
              items={items}
              selected={selectedIds.has(item.id)}
              onSelectToggle={toggleRowSelect}
              onUpdate={(id: number, title: string, description: string) =>
                updateMut.mutate({ id, title, description })
              }
              onDelete={(id: number) => deleteMut.mutate(id)}
              onToggleComplete={(id: number, completed: boolean) =>
                setCompletedMut.mutate({ id, completed })
              }
              isToggling={setCompletedMut.isPending}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
