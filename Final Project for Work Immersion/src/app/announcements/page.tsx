import { listEntities } from "@/lib/content-service";
import { Announcement } from "@/types/content";
import { Badge } from "@/components/Badge";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

export default async function AnnouncementsPage() {
  const announcements = await listEntities<Announcement>("announcements");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Announcements</h2>
        <p className="text-slate-600">
          All official school advisories and reminders are posted here.
        </p>
      </div>

      {announcements.length === 0 ? (
        <EmptyState message="No announcements yet. Check back later." />
      ) : (
        <div className="space-y-4">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <Badge scheme={item.type === "urgent" ? "accent" : "primary"} label={item.type} />
                {item.pinned && <Badge scheme="secondary" label="Pinned" />}
                <span className="text-xs text-slate-500">
                  {new Date(item.date).toLocaleDateString()}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
              <p className="text-slate-600 mt-2 whitespace-pre-line">{item.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

