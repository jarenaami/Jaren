import Link from "next/link";

const adminRoutes = [
  { title: "Announcements", href: "/admin/announcements", description: "Post urgent or general advisories." },
  { title: "News", href: "/admin/news", description: "Share campus stories and achievements." },
  { title: "Events", href: "/admin/events", description: "Maintain the school calendar." },
  { title: "Directory", href: "/admin/directory", description: "Update teacher and staff information." },
  { title: "Downloads", href: "/admin/downloads", description: "Upload forms and documents." }
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Admin Dashboard</h2>
        <p className="text-slate-600">Manage content displayed on the public website.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {adminRoutes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm hover:border-primary transition"
          >
            <h3 className="text-xl font-semibold text-slate-900">{route.title}</h3>
            <p className="text-sm text-slate-600 mt-1">{route.description}</p>
            <p className="text-primary font-semibold text-sm mt-3">Manage {route.title} →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

