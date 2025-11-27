"use client";

import { useEffect, useMemo, useState } from "react";
import { Announcement } from "@/types/content";
import { apiRequest } from "@/lib/api-client";
import { EmptyState } from "@/components/EmptyState";

type AnnouncementPayload = Omit<Announcement, "id">;

const defaultForm: AnnouncementPayload = {
  title: "",
  content: "",
  date: new Date().toISOString().split("T")[0],
  type: "general",
  pinned: false
};

export default function AdminAnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [form, setForm] = useState<AnnouncementPayload>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = useMemo(() => Boolean(editingId), [editingId]);

  async function loadData() {
    const data = await apiRequest<Announcement[]>("/api/announcements");
    setItems(data);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleCheckboxChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: checked }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (editingId) {
        await apiRequest(`/api/announcements`, {
          method: "PUT",
          body: JSON.stringify({ id: editingId, ...form })
        });
      } else {
        await apiRequest(`/api/announcements`, {
          method: "POST",
          body: JSON.stringify(form)
        });
      }
      await loadData();
      setForm(defaultForm);
      setEditingId(null);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this announcement?")) return;
    setLoading(true);
    setError(null);
    try {
      await apiRequest(`/api/announcements`, {
        method: "DELETE",
        body: JSON.stringify({ id })
      });
      await loadData();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function startEdit(item: Announcement) {
    setForm({
      title: item.title,
      content: item.content,
      date: item.date,
      type: item.type,
      pinned: item.pinned
    });
    setEditingId(item.id);
  }

  function cancelEdit() {
    setEditingId(null);
    setForm(defaultForm);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-slate-900">Manage Announcements</h2>
        <p className="text-slate-600">Create or edit urgent and general advisories.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Date
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          Content
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            required
            rows={4}
            className="border border-slate-300 rounded px-3 py-2"
          />
        </label>

        <div className="grid gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-1 text-sm">
            Type
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              className="border border-slate-300 rounded px-3 py-2"
            >
              <option value="general">General</option>
              <option value="urgent">Urgent</option>
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              name="pinned"
              checked={form.pinned}
              onChange={handleCheckboxChange}
              className="h-4 w-4"
            />
            Pin at top
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
          >
            {isEditing ? "Update Announcement" : "Create Announcement"}
          </button>
          {isEditing && (
            <button type="button" onClick={cancelEdit} className="text-sm text-slate-500 hover:text-slate-700">
              Cancel edit
            </button>
          )}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>

      <section className="space-y-3">
        {items.length === 0 ? (
          <EmptyState message="No announcements found." />
        ) : (
          items.map((item) => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <span>{new Date(item.date).toLocaleDateString()}</span>
                <span>•</span>
                <span className="uppercase">{item.type}</span>
                {item.pinned && (
                  <>
                    <span>•</span>
                    <span>Pinned</span>
                  </>
                )}
              </div>
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="text-sm text-slate-600 whitespace-pre-line">{item.content}</p>
              <div className="flex gap-3 text-sm">
                <button className="text-primary font-semibold" onClick={() => startEdit(item)}>
                  Edit
                </button>
                <button className="text-red-600" onClick={() => handleDelete(item.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

