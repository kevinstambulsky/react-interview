export default function BulkActionsBar({
  count, onComplete, onIncomplete, onDelete, disabled
}: { count:number; onComplete:()=>void; onIncomplete:()=>void; onDelete:()=>void; disabled:boolean }) {
  if (count===0) return null;
  return (
    <div className="flex-row" style={{ justifyContent:"space-between", alignItems:"center" }}>
      <p style={{ margin:0, opacity:.9 }}>{count} item{count>1?"s":""} selected</p>
      <div style={{ display:"flex", gap:"0.5rem" }}>
        <button className="save-button" disabled={disabled} onClick={onComplete}>Mark selected complete</button>
        <button className="cancel-button" disabled={disabled} onClick={onIncomplete}>Mark selected incomplete</button>
        <button className="delete-button" disabled={disabled} onClick={onDelete}>Delete selected</button>
      </div>
    </div>
  );
}
