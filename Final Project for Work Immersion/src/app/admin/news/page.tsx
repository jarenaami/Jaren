"use client";

import { useEffect, useState } from "react";
import { NewsArticle } from "@/types/content";
import { apiRequest } from "@/lib/api-client";
import { EmptyState } from "@/components/EmptyState";

type NewsPayload = Omit<NewsArticle, "id">;

const defaultForm: NewsPayload = {
  title: "",
  content: "",
  date: new Date().toISOString().split("T")[0],
  category: "General"
};

export default function AdminNewsPage() {
  const [items, setItems] = useState<NewsArticle[]>([]);
  const [form, setForm] = useState<NewsPayload>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    const data = await apiRequest<NewsArticle[]>("/api/news");
    setItems(data);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        await apiRequest("/api/news", {
          method: "PUT",
          body: JSON.stringify({ id: editingId, ...form })
        });
      } else {
        await apiRequest("/api/news", {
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
    if (!confirm("Delete this article?")) return;
    setLoading(true);
    setError(null);
    try {
      await apiRequest("/api/news", {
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

  function startEdit(item: NewsArticle) {
    setForm({
      title: item.title,
      content: item.content,
      date: item.date,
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
        <h2 className="text-2xl font-semibold text-slate-900">Manage News</h2>
        <p className="text-slate-600">Post school stories and highlight achievements.</p>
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

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
          >
            {editingId ? "Update Article" : "Publish Article"}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="text-sm text-slate-500 hover:text-slate-700">
              Cancel edit
            </button>
          )}
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>

      <section className="space-y-3">
        {items.length === 0 ? (
          <EmptyState message="No news articles found." />
        ) : (
          items.map((item) => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-2">
              <p className="text-xs text-slate-500 uppercase tracking-wide">
                {item.category} · {new Date(item.date).toLocaleDateString()}
              </p>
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

