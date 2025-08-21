import { useState } from "react";
import { isDuplicateTitle } from "../../utils/validators";

export default function AddItemForm({ items, onAdd }:{ items:{id:number;title:string}[]; onAdd:(t:string,d:string)=>void }) {
  const [title, setTitle] = useState(""); const [desc, setDesc] = useState("");
  const t = title.trim(), d = desc.trim();
  const isDup = !!t && isDuplicateTitle(items, t);

  return (
    <div>
    <div className="flex-row">
      <input placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} maxLength={200}
             className={isDup ? "input-error" : undefined}/>
      <input placeholder="Description" value={desc} onChange={e=>setDesc(e.target.value)} maxLength={200}/>
      <button className="save-description-button" disabled={!t || !d || isDup}
              onClick={()=> {onAdd(t, d), setTitle(""), setDesc("")}}>Add</button>
    </div>
    <div className="dupTitleError">
    {isDup && <small className="error-text" style={{ marginLeft:8 }}>Title already exists</small>}
    </div>
    </div>
  );
}
