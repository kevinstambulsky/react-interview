import { useState } from "react";
import { isDuplicateName } from "../../utils/validators";

export default function AddListForm({ lists, onAdd }: { lists: {name:string}[]; onAdd: (name:string)=>void }) {
  const [name, setName] = useState("");
  const newName = name.trim();
  const isDup = !!newName && isDuplicateName(lists, newName);

  return (
    <div>
      <div className="flex-row">
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="New list name" maxLength={200}
              className={isDup ? "input-error" : undefined}/>
        <button className="save-button" disabled={!newName || isDup} onClick={()=> {onAdd(newName), setName("")}}>Save</button>
      </div>
      <div>
      {isDup && <small className="error-text" style={{ marginLeft: 8 }}>Name already exists</small>}
      </div>
    </div>
  );
}
