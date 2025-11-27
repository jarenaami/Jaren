"use client";

import { useEffect, useState } from "react";
import { DownloadFile } from "@/types/content";
import { apiRequest } from "@/lib/api-client";
import { EmptyState } from "@/components/EmptyState";

type DownloadPayload = Omit<DownloadFile, "id">;

const defaultForm: DownloadPayload = {
  name: "",
  description: "",
  url: "",
  category: "Forms"
};

export default function AdminDownloadsPage() {
  const [items, setItems] = useState<DownloadFile[]>([]);
  const [form, setForm] = useState<DownloadPayload>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    const data = await apiRequest<DownloadFile[]>("/api/downloads");
    setItems(data);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        await apiRequest("/api/downloads", {
          method: "PUT",
          body: JSON.stringify({ id: editingId, ...form })
        });
      } else {
        await apiRequest("/api/downloads", {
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
    if (!confirm("Delete this file entry?")) return;
    setLoading(true);
    setError(null);
    try {
      await apiRequest("/api/downloads", {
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

  function startEdit(item: DownloadFile) {
    setForm({
      name: item.name,
      description: item.description,
      url: item.url,
      category: item.category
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
        <h2 className="text-2xl font-semibold text-slate-900">Manage Downloads</h2>
        <p className="text-slate-600">Upload links to school forms, memos, and schedules.</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            File Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Category
            <input
              type="text"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
        </div>

        <label className="flex flex-col gap-1 text-sm">
          File URL
          <input
            type="url"
            name="url"
            value={form.url}
            onChange={handleChange}
            required
            placeholder="https://"
            className="border border-slate-300 rounded px-3 py-2"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            required
            className="border border-slate-300 rounded px-3 py-2"
          />
        </label>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
          >
            {editingId ? "Update File" : "Add File"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Cancel edit
            </button>
          )}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>

      <section className="space-y-3">
        {items.length === 0 ? (
          <EmptyState message="No downloadable files added yet." />
        ) : (
          items.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-2"
            >
              <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">{item.category}</p>
                  <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
                </div>
                <a href={item.url} target="_blank" rel="noreferrer" className="text-sm text-primary font-semibold">
                  Preview link
                </a>
              </div>
              <p className="text-sm text-slate-600 whitespace-pre-line">{item.description}</p>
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

