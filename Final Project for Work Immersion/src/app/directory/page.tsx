import { listEntities } from "@/lib/content-service";
import { StaffMember } from "@/types/content";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

export default async function DirectoryPage() {
  const staff = await listEntities<StaffMember>("staff");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Teacher & Staff Directory</h2>
        <p className="text-slate-600">
          Know who to contact by department, role, or specialization.
        </p>
      </div>

      {staff.length === 0 ? (
        <EmptyState message="Directory is empty. Add staff via the admin page." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {staff.map((member) => (
            <article
              key={member.id}
              className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-900">{member.name}</h3>
              <p className="text-sm text-slate-500">
                {member.role} · {member.department}
              </p>
              <a
                href={`mailto:${member.email}`}
                className="text-primary font-medium text-sm mt-2 inline-block"
              >
                {member.email}
              </a>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

