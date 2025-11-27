import { listEntities } from "@/lib/content-service";
import { EventItem } from "@/types/content";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

export default async function EventsPage() {
  const events = await listEntities<EventItem>("events");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Events Calendar</h2>
        <p className="text-slate-600">
          Check upcoming programs, exams, holidays, and important deadlines.
        </p>
      </div>

      {events.length === 0 ? (
        <EmptyState message="No events are scheduled yet." />
      ) : (
        <div className="grid gap-4">
          {events.map((event) => (
            <article key={event.id} className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-xl font-semibold text-slate-900">{event.title}</h3>
              <p className="text-sm text-slate-500 mt-1">
                {new Date(event.date).toLocaleDateString()} · {event.time} · {event.location}
              </p>
              <p className="text-slate-600 mt-3 whitespace-pre-line">{event.description}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

