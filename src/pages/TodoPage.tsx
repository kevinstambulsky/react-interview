import { useState } from "react";
import TodoListsTable from "../components/TodoList/TodoListsTable";
import TodoItemsTable from "../components/TodoListItem/TodoListItemsTable";

export default function TodoPage() {
  const [selectedListId, setSelectedListId] = useState<number | null>(null);

  return (
    <div className="app-container">
      <section className="column left-column">
        <TodoListsTable
          selectedListId={selectedListId}
          onSelect={setSelectedListId} // accepts number | null
        />
      </section>

      <section className="column right-column">
        {selectedListId ? (
          <TodoItemsTable listId={selectedListId} />
        ) : (
          <div>
            <h3>Todo List Items</h3>
            <p style={{ opacity: 0.85 }}>Select a Todo List to see its items.</p>
          </div>
        )}
      </section>
    </div>
  );
}
