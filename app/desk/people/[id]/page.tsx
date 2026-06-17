import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/desk/PageShell";
import { DataCard } from "@/components/desk/ui/DataCard";
import { Labeled, inputCls, SubmitButton } from "@/components/desk/ui/form";
import { RelatedTasks } from "@/components/desk/RelatedTasks";
import { RelatedActivity } from "@/components/desk/RelatedActivity";
import { getPerson } from "@/lib/people";
import { listCompanies } from "@/lib/companies";
import { listTasks } from "@/lib/tasks";
import { listActivity } from "@/lib/activity";
import { updatePersonAction } from "../actions";

export default async function PersonDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const person = await getPerson(id);
  if (!person) notFound();

  const [companies, tasks, activity] = await Promise.all([
    listCompanies(),
    listTasks({ relatedType: "person", relatedId: id }),
    listActivity("person", id),
  ]);
  const path = `/desk/people/${id}`;

  return (
    <PageShell
      title={person.full_name}
      action={
        <Link href="/desk/people" className="font-mono text-[11px] uppercase tracking-[0.12em] text-faint hover:text-ink">
          ← People
        </Link>
      }
    >
      {person.tags.length > 0 ? (
        <div className="mb-4 flex flex-wrap gap-1.5">
          {person.tags.map((t) => (
            <span
              key={t}
              className="inline-flex items-center border border-line bg-panel px-2 py-0.5 text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      ) : null}
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <DataCard title="Details">
          <form action={updatePersonAction} className="space-y-3">
            <input type="hidden" name="id" value={person.id} />
            <Labeled label="Full name">
              <input name="fullName" defaultValue={person.full_name} className={inputCls} />
            </Labeled>
            <div className="grid grid-cols-2 gap-3">
              <Labeled label="Title">
                <input name="title" defaultValue={person.title ?? ""} className={inputCls} />
              </Labeled>
              <Labeled label="Company">
                <select name="companyId" defaultValue={person.company_id ?? ""} className={inputCls}>
                  <option value="">— None —</option>
                  {companies.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </Labeled>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Labeled label="Email">
                <input name="email" type="email" defaultValue={person.email ?? ""} className={inputCls} />
              </Labeled>
              <Labeled label="Phone">
                <input name="phone" defaultValue={person.phone ?? ""} className={inputCls} />
              </Labeled>
            </div>
            <Labeled label="Notes">
              <textarea name="notes" defaultValue={person.notes ?? ""} rows={4} className={inputCls} />
            </Labeled>
            <SubmitButton>Save</SubmitButton>
          </form>
        </DataCard>

        <div className="space-y-4">
          <RelatedTasks relatedType="person" relatedId={id} path={path} items={tasks} />
          <RelatedActivity relatedType="person" relatedId={id} path={path} items={activity} />
        </div>
      </div>
    </PageShell>
  );
}
