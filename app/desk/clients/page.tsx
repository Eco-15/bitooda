import { PageShell } from "@/components/desk/PageShell";
import { ClientsTable } from "@/components/desk/ClientsTable";
import { listCompanies, COMPANY_KINDS, COMPANY_STAGES } from "@/lib/companies";
import { createCompanyAction } from "./actions";

const fieldCls = "border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-ink";

export default async function ClientsPage() {
  const companies = await listCompanies();
  return (
    <PageShell title="Clients">
      <form action={createCompanyAction} className="mb-4 flex flex-wrap items-end gap-2 border border-line bg-paper p-3">
        <input name="name" required placeholder="Company name" className={`min-w-[200px] flex-1 ${fieldCls}`} />
        <input name="domain" placeholder="domain.com" className={fieldCls} />
        <select name="kind" defaultValue="prospect" className={`${fieldCls} capitalize`}>
          {COMPANY_KINDS.map((k) => (
            <option key={k} value={k}>{k}</option>
          ))}
        </select>
        <select name="stage" defaultValue="lead" className={`${fieldCls} capitalize`}>
          {COMPANY_STAGES.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
        <button className="bg-ink px-4 py-2 text-sm font-medium text-paper hover:bg-muted">Add client</button>
      </form>
      <ClientsTable rows={companies} />
    </PageShell>
  );
}
