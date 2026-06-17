import { addTaskAction, toggleTaskAction } from "@/app/desk/actions";
import { DataCard } from "@/components/desk/ui/DataCard";
import { formatDate } from "@/lib/format";
import type { Task, RelatedType } from "@/lib/tasks";

// Task list + inline add + toggle. Server component (forms post server actions).
export function RelatedTasks({
  relatedType,
  relatedId,
  path,
  items,
}: {
  relatedType: RelatedType;
  relatedId: string;
  path: string;
  items: Task[];
}) {
  return (
    <DataCard title="Tasks" bodyClassName="p-0">
      <form action={addTaskAction} className="flex gap-2 border-b border-line p-3">
        <input type="hidden" name="relatedType" value={relatedType} />
        <input type="hidden" name="relatedId" value={relatedId} />
        <input type="hidden" name="path" value={path} />
        <input
          name="title"
          required
          placeholder="Add task…"
          className="flex-1 border border-line bg-paper px-3 py-1.5 text-sm outline-none focus:border-ink"
        />
        <input type="date" name="dueDate" className="border border-line bg-paper px-2 text-sm text-muted outline-none" />
        <button className="bg-ink px-3 text-sm text-paper hover:bg-muted">Add</button>
      </form>
      <ul className="divide-y divide-line">
        {items.length === 0 ? (
          <li className="px-4 py-6 text-center text-xs text-faint">No tasks.</li>
        ) : (
          items.map((t) => (
            <li key={t.id} className="flex items-center gap-3 px-4 py-2.5">
              <form action={toggleTaskAction} className="flex">
                <input type="hidden" name="id" value={t.id} />
                <input type="hidden" name="status" value={t.status} />
                <input type="hidden" name="path" value={path} />
                <button
                  aria-label="Toggle task"
                  className={`h-4 w-4 border ${t.status === "done" ? "border-ink bg-ink" : "border-line-strong"}`}
                />
              </form>
              <span className={`flex-1 text-sm ${t.status === "done" ? "text-faint line-through" : "text-ink"}`}>
                {t.title}
              </span>
              {t.due_date ? <span className="text-[11px] text-faint">{formatDate(t.due_date)}</span> : null}
            </li>
          ))
        )}
      </ul>
    </DataCard>
  );
}
