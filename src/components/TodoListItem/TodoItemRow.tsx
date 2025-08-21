import { useState } from "react";
import { isDuplicateTitle } from "../../utils/validators";
import { truncate } from "../../utils/strings";
import { FaEdit, FaSave, FaTimes, FaTrash } from "react-icons/fa";

export default function TodoItemRow({
  item, items, selected, onSelectToggle, onUpdate, onDelete, onToggleComplete, isToggling
}: any) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(item.title);
  const [desc, setDesc] = useState(item.description);

  const isEditDup = editing && isDuplicateTitle(items, title, item.id);
  const toggleLabel = item.completed ? "Mark as Incomplete" : "Mark as Complete";
  const toggleBtnClass = `${item.completed ? "cancel-button" : "save-button"} toggle-complete-btn`;

  return (
    <tr className={selected ? "selected" : ""}>
      <td className="col-checkbox">
        <input type="checkbox" checked={selected} onChange={()=>onSelectToggle(item.id)} />
      </td>

      <td className="col-title">
        {editing ? (
          <input value={title} onChange={e=>setTitle(e.target.value)} maxLength={200}
                 className={isEditDup ? "input-error" : undefined}/>
        ) : <span title={item.title}>{truncate(item.title)}</span>}
      </td>

      <td className="col-desc">
        {editing ? (
          <input value={desc} onChange={e=>setDesc(e.target.value)} maxLength={200}/>
        ) : <span title={item.description}>{truncate(item.description)}</span>}
      </td>

      <td className="col-complete"><span>{item.completed ? "✅" : "❌"}</span></td>

      <td className="col-actions">
        <div className="row-actions">
          {editing ? (
            <>
              <button className="save-button" disabled={!title.trim() || !desc.trim() || isEditDup}
                      onClick={()=>{ if (!title.trim() || !desc.trim() || isEditDup) return; onUpdate(item.id, title.trim(), desc.trim()); setEditing(false); }}>
                <FaSave/>
              </button>
              <button className="cancel-button" onClick={()=>{ setEditing(false); setTitle(item.title); setDesc(item.description); }}>
                <FaTimes/>
              </button>
              {isEditDup && <small className="error-text" style={{ marginLeft:8 }}>Title already exists</small>}
            </>
          ) : (
            <>
              <button className="edit-button" onClick={()=>setEditing(true)}><FaEdit/></button>
              <button className="delete-button" onClick={()=>onDelete(item.id)}><FaTrash/></button>
              <button className={toggleBtnClass} disabled={isToggling} onClick={()=>onToggleComplete(item.id, !item.completed)}>
                {isToggling ? "Updating..." : toggleLabel}
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}
