import Link from "next/link";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { listTasks, type Task } from "@/lib/tasks";
import { addTaskAction, toggleTaskAction } from "@/app/desk/actions";
import { formatDate } from "@/lib/format";

const fieldCls = "border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";
const RELATED_PATH: Record<string, string> = {
  company: "/desk/clients",
  person: "/desk/people",
  investor: "/desk/investors",
};

function TaskList({ items }: { items: Task[] }) {
  if (items.length === 0) {
    return <p className="px-4 py-6 text-center text-xs text-faint">Nothing here.</p>;
  }
  return (
    <ul className="divide-y divide-line">
      {items.map((t) => (
        <li key={t.id} className="flex items-center gap-3 px-4 py-2.5">
          <form action={toggleTaskAction} className="flex">
            <input type="hidden" name="id" value={t.id} />
            <input type="hidden" name="status" value={t.status} />
            <input type="hidden" name="path" value="/desk/tasks" />
            <button
              aria-label="Toggle task"
              className={`h-4 w-4 border ${t.status === "done" ? "border-ink bg-ink" : "border-line-strong"}`}
            />
          </form>
          <span className={`flex-1 text-sm ${t.status === "done" ? "text-faint line-through" : "text-ink"}`}>
            {t.title}
          </span>
          {t.related_type && t.related_id ? (
            <Link
              href={`${RELATED_PATH[t.related_type]}/${t.related_id}`}
              className="text-[11px] capitalize text-faint hover:text-ink"
            >
              {t.related_type} ↗
            </Link>
          ) : null}
          {t.due_date ? <span className="mono text-[11px] text-faint">{formatDate(t.due_date)}</span> : null}
        </li>
      ))}
    </ul>
  );
}

export default async function TasksPage() {
  const tasks = await listTasks();
  const open = tasks.filter((t) => t.status === "open");
  const done = tasks.filter((t) => t.status === "done");

  return (
    <PageShell title="Tasks">
      <form action={addTaskAction} className="mb-4 flex flex-wrap items-end gap-2 border border-line bg-paper p-3">
        <input type="hidden" name="path" value="/desk/tasks" />
        <input name="title" required placeholder="New task…" className={`min-w-[220px] flex-1 ${fieldCls}`} />
        <input type="date" name="dueDate" className={fieldCls} />
        <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Add task</button>
      </form>

      <DataCard title={`Open (${open.length})`} bodyClassName="p-0">
        <TaskList items={open} />
      </DataCard>

      {done.length > 0 ? (
        <div className="mt-4">
          <DataCard title={`Done (${done.length})`} bodyClassName="p-0">
            <TaskList items={done} />
          </DataCard>
        </div>
      ) : null}
    </PageShell>
  );
}
