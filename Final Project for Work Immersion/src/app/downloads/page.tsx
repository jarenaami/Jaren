import { listEntities } from "@/lib/content-service";
import { DownloadFile } from "@/types/content";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

export default async function DownloadsPage() {
  const files = await listEntities<DownloadFile>("downloads");

  const grouped = files.reduce<Record<string, DownloadFile[]>>((acc, file) => {
    acc[file.category] = acc[file.category] ? [...acc[file.category], file] : [file];
    return acc;
  }, {});

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Downloadable Forms & Documents</h2>
        <p className="text-slate-600">Access school forms, memos, and schedules anytime.</p>
      </div>

      {files.length === 0 ? (
        <EmptyState message="No files uploaded yet." />
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([category, items]) => (
            <section key={category} className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-3">{category}</h3>
              <ul className="space-y-3">
                {items.map((file) => (
                  <li key={file.id} className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                      <p className="font-semibold text-slate-900">{file.name}</p>
                      <p className="text-sm text-slate-600">{file.description}</p>
                    </div>
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      Download
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

