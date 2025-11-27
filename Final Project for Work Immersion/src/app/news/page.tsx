import { listEntities } from "@/lib/content-service";
import { NewsArticle } from "@/types/content";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

export default async function NewsPage() {
  const articles = await listEntities<NewsArticle>("news");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">School News</h2>
        <p className="text-slate-600">Stories, achievements, and campus highlights.</p>
      </div>

      {articles.length === 0 ? (
        <EmptyState message="No news articles have been posted yet." />
      ) : (
        <div className="grid gap-4">
          {articles.map((item) => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-lg p-6">
              <p className="text-xs text-slate-500 uppercase tracking-wide">
                {item.category} · {new Date(item.date).toLocaleDateString()}
              </p>
              <h3 className="text-xl font-semibold text-slate-900 mt-2">{item.title}</h3>
              <p className="text-slate-600 mt-3 whitespace-pre-line">{item.content}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

