export const dynamic = "force-dynamic";

import Link from "next/link";
import { listEntities } from "@/lib/content-service";
import { Announcement, EventItem, NewsArticle } from "@/types/content";
import { Badge } from "@/components/Badge";
import { SectionCard } from "@/components/SectionCard";

async function getData() {
  const [announcements, news, events] = await Promise.all([
    listEntities<Announcement>("announcements"),
    listEntities<NewsArticle>("news"),
    listEntities<EventItem>("events")
  ]);

  return {
    announcements: announcements.slice(0, 3),
    news: news.slice(0, 3),
    events: events.slice(0, 3)
  };
}

export default async function HomePage() {
  const { announcements, news, events } = await getData();

  return (
    <div className="space-y-8">
      <SectionCard
        title="Welcome!"
        description="All school announcements, news, events, and documents in one official site."
        actionSlot={
          <Link href="/admin" className="text-sm font-semibold text-primary hover:underline">
            Go to Admin →
          </Link>
        }
      >
        <p className="text-slate-600 leading-relaxed">
          Stay updated with important reminders, student achievements, upcoming programs, and
          downloadable forms. This portal is accessible on any device so students, teachers, and
          parents never miss critical updates again.
        </p>
      </SectionCard>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <SectionCard title="Announcements" description="Latest reminders and advisories.">
          {announcements.map((item) => (
            <article
              key={item.id}
              className="border border-slate-100 rounded-lg p-4 flex flex-col gap-2 bg-slate-50"
            >
              <div className="flex items-center gap-2">
                <Badge scheme={item.type === "urgent" ? "accent" : "primary"} label={item.type} />
                {item.pinned && <Badge scheme="secondary" label="Pinned" />}
              </div>
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 line-clamp-3">{item.content}</p>
              <span className="text-xs text-slate-500">
                Posted {new Date(item.date).toLocaleDateString()}
              </span>
            </article>
          ))}
          <Link href="/announcements" className="text-sm font-semibold text-primary hover:underline">
            View all announcements →
          </Link>
        </SectionCard>

        <SectionCard title="School News" description="Stories from around campus.">
          {news.map((item) => (
            <article key={item.id} className="border border-slate-100 rounded-lg p-4 bg-white">
              <p className="text-xs text-slate-500 mb-1">
                {item.category} · {new Date(item.date).toLocaleDateString()}
              </p>
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 line-clamp-3">{item.content}</p>
            </article>
          ))}
          <Link href="/news" className="text-sm font-semibold text-primary hover:underline">
            Read more news →
          </Link>
        </SectionCard>

        <SectionCard title="Upcoming Events" description="Mark important dates.">
          {events.map((item) => (
            <article key={item.id} className="border border-slate-100 rounded-lg p-4 bg-white">
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600">
                {new Date(item.date).toLocaleDateString()} · {item.time} · {item.location}
              </p>
              <p className="text-sm text-slate-600 line-clamp-3">{item.description}</p>
            </article>
          ))}
          <Link href="/events" className="text-sm font-semibold text-primary hover:underline">
            View full calendar →
          </Link>
        </SectionCard>
      </div>
    </div>
  );
}

