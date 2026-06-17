import { PageShell } from "@/components/desk/PageShell";
import { PeopleTable } from "@/components/desk/PeopleTable";
import { listPeople } from "@/lib/people";
import { listCompanies } from "@/lib/companies";
import { createPersonAction } from "./actions";

const fieldCls = "border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default async function PeoplePage() {
  const [people, companies] = await Promise.all([listPeople(), listCompanies()]);
  return (
    <PageShell title="People">
      <form action={createPersonAction} className="mb-4 flex flex-wrap items-end gap-2 border border-line bg-paper p-3">
        <input name="fullName" required placeholder="Full name" className={`min-w-[180px] flex-1 ${fieldCls}`} />
        <input name="title" placeholder="Title" className={fieldCls} />
        <input name="email" type="email" placeholder="email@co.com" className={fieldCls} />
        <select name="companyId" defaultValue="" className={fieldCls}>
          <option value="">— Company —</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Add person</button>
      </form>
      <PeopleTable rows={people} />
    </PageShell>
  );
}
