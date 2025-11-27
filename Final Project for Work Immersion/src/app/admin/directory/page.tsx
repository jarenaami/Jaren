"use client";

import { useEffect, useState } from "react";
import { StaffMember } from "@/types/content";
import { apiRequest } from "@/lib/api-client";
import { EmptyState } from "@/components/EmptyState";

type StaffPayload = Omit<StaffMember, "id">;

const defaultForm: StaffPayload = {
  name: "",
  role: "",
  department: "",
  email: ""
};

export default function AdminDirectoryPage() {
  const [items, setItems] = useState<StaffMember[]>([]);
  const [form, setForm] = useState<StaffPayload>(defaultForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadData() {
    const data = await apiRequest<StaffMember[]>("/api/directory");
    setItems(data);
  }

  useEffect(() => {
    loadData().catch((err) => setError(err.message));
  }, []);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (editingId) {
        await apiRequest("/api/directory", {
          method: "PUT",
          body: JSON.stringify({ id: editingId, ...form })
        });
      } else {
        await apiRequest("/api/directory", {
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
    if (!confirm("Remove this staff member?")) return;
    setLoading(true);
    setError(null);
    try {
      await apiRequest("/api/directory", {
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

  function startEdit(item: StaffMember) {
    setForm({
      name: item.name,
      role: item.role,
      department: item.department,
      email: item.email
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
        <h2 className="text-2xl font-semibold text-slate-900">Manage Directory</h2>
        <p className="text-slate-600">Update teacher and staff contact details.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            Full Name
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
            Role
            <input
              type="text"
              name="role"
              value={form.role}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm">
            Department
            <input
              type="text"
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="border border-slate-300 rounded px-3 py-2"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white px-4 py-2 rounded font-semibold disabled:opacity-50"
          >
            {editingId ? "Update Staff" : "Add Staff"}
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
          <EmptyState message="No staff members added yet." />
        ) : (
          items.map((item) => (
            <article key={item.id} className="bg-white border border-slate-200 rounded-lg p-5 shadow-sm flex flex-col gap-1">
              <h3 className="text-lg font-semibold text-slate-900">{item.name}</h3>
              <p className="text-sm text-slate-500">
                {item.role} · {item.department}
              </p>
              <a href={`mailto:${item.email}`} className="text-sm text-primary font-semibold">
                {item.email}
              </a>
              <div className="flex gap-3 text-sm mt-2">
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

