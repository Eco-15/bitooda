import { addActivityAction } from "@/app/desk/actions";
import { DataCard } from "@/components/desk/ui/DataCard";
import { formatDateTime } from "@/lib/format";
import type { ActivityRow } from "@/lib/activity";
import type { RelatedType } from "@/lib/tasks";

// Activity timeline + inline composer. Server component (form posts a server action).
export function RelatedActivity({
  relatedType,
  relatedId,
  path,
  items,
}: {
  relatedType: RelatedType;
  relatedId: string;
  path: string;
  items: ActivityRow[];
}) {
  return (
    <DataCard title="Activity" bodyClassName="p-0">
      <form action={addActivityAction} className="flex gap-2 border-b border-line p-3">
        <input type="hidden" name="relatedType" value={relatedType} />
        <input type="hidden" name="relatedId" value={relatedId} />
        <input type="hidden" name="path" value={path} />
        <select name="kind" className="border border-line bg-paper px-2 text-xs text-muted outline-none">
          <option value="note">Note</option>
          <option value="call">Call</option>
          <option value="email">Email</option>
          <option value="meeting">Meeting</option>
        </select>
        <input
          name="body"
          required
          placeholder="Log a note…"
          className="flex-1 border border-line bg-paper px-3 py-1.5 text-sm outline-none focus:border-ink"
        />
        <button className="bg-ink px-3 text-sm text-paper hover:bg-muted">Add</button>
      </form>
      <ul className="divide-y divide-line">
        {items.length === 0 ? (
          <li className="px-4 py-6 text-center text-xs text-faint">No activity yet.</li>
        ) : (
          items.map((a) => (
            <li key={a.id} className="px-4 py-3">
              <div className="flex items-center justify-between text-[11px] text-faint">
                <span className="uppercase tracking-[0.1em]">{a.kind}</span>
                <span>{formatDateTime(a.created_at)}</span>
              </div>
              <p className="mt-1 whitespace-pre-wrap text-sm text-ink">{a.body}</p>
              {a.actor_name ? <p className="mt-0.5 text-[11px] text-faint">— {a.actor_name}</p> : null}
            </li>
          ))
        )}
      </ul>
    </DataCard>
  );
}
