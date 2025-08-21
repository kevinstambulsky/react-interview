import { useState } from "react";
import { isDuplicateName } from "../../utils/validators";
import { truncate } from "../../utils/strings";
import { FaEdit, FaSave, FaTimes, FaTrash } from "react-icons/fa";

export default function TodoListRow({
  list, lists, selected, onSelect, onUpdate, onDelete
}: {
  list: { id:number; name:string };
  lists: { id:number; name:string }[];
  selected: boolean;
  onSelect: (id:number)=>void;
  onUpdate: (id:number, name:string)=>void;
  onDelete: (id:number)=>void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(list.name);
  const isDup = editing && isDuplicateName(lists.filter(l=>l.id!==list.id), name);

  return (
    <tr className={selected ? "selected" : ""}>
      <td onClick={()=>onSelect(list.id)} style={{ cursor:"pointer" }}>
        {editing ? (
          <input value={name} onChange={e=>setName(e.target.value)} maxLength={200}
                 className={isDup ? "input-error" : undefined}/>
        ) : (
          <span title={list.name}>{truncate(list.name)}</span>
        )}
      </td>
      <td>
        {editing ? (
          <>
            <button className="save-button" disabled={!name.trim() || isDup}
                    onClick={()=>{ if (!name.trim() || isDup) return; onUpdate(list.id, name.trim()); setEditing(false); }}>
              <FaSave/>
            </button>
            <button className="cancel-button" onClick={()=>{ setEditing(false); setName(list.name); }}>
              <FaTimes/>
            </button>
            <div className="ListItemErrorEditingDiv">
            {isDup && <small className="error-text" style={{ marginLeft:8 }}>Name already exists</small>}
            </div>
          </>
        ) : (
          <>
            <button className="edit-button" onClick={()=>setEditing(true)}><FaEdit/></button>
            <button className="delete-button" onClick={()=>onDelete(list.id)}><FaTrash/></button>
          </>
        )}
      </td>
    </tr>
  );
}
