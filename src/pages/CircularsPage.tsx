import React, { useEffect, useState } from "react";
import api from "../api/client";
import { CircularTargetType } from "./types";

interface Circular {
  id: number;
  title: string;
  content: string;
  targetType: CircularTargetType;
  targetYear?: number;
  targetStudentId: string;
  published: boolean;
}

const CircularsPage: React.FC = () => {
  const [circulars, setCirculars] = useState<Circular[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [targetType, setTargetType] = useState<CircularTargetType>("ALL");
  const [targetYear, setTargetYear] = useState<number | "">("");

  const load = async () => {
    const res = await api.get<Circular[]>("/circulars");
    setCirculars(res.data);
  };

  useEffect(() => {
    void load();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/circulars", {
      title,
      content,
      targetType,
      targetYear: targetType === "YEAR" ? targetYear || null : null
    });
    setTitle("");
    setContent("");
    setTargetType("ALL");
    setTargetYear("");
    await load();
  };

  const publish = async (id: number) => {
    await api.post(`/circulars/${id}/publish`);
    await load();
  };

  const remove = async (id: number) => {
    if (!window.confirm("Delete this circular?")) return;
    await api.delete(`/circulars/${id}`);
    await load();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Circulars</h1>
      <form
        onSubmit={submit}
        className="bg-white p-4 rounded-lg shadow space-y-3"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Title
            </label>
            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Content
            </label>
            <textarea
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              rows={3}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Target
            </label>
            <select
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={targetType}
              onChange={(e) => setTargetType(e.target.value as CircularTargetType)}
            >
              <option value="ALL">All students</option>
              <option value="YEAR">By year</option>
            </select>
          </div>
          {targetType === "YEAR" && (
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Year
              </label>
              <select
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                value={targetYear}
                onChange={(e) =>
                  setTargetYear(e.target.value ? Number(e.target.value) : "")
                }
              >
                <option value="">Select</option>
                {[1, 2, 3, 4].map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
        >
          Create Circular
        </button>
      </form>

      <div className="bg-white rounded-lg shadow divide-y divide-slate-100">
        {circulars.map((c) => (
          <div key={c.id} className="p-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-semibold text-slate-800">{c.title}</h2>
              <p className="text-sm text-slate-700 mt-1 whitespace-pre-line">
                {c.content}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Target:{" "}
                {c.targetType === "ALL"
                  ? "All students"
                  : c.targetType === "YEAR"
                  ? `Year ${c.targetYear}`
                  : "Student"}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  c.published
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-amber-100 text-amber-700"
                }`}
              >
                {c.published ? "Published" : "Draft"}
              </span>
              {!c.published && (
                <button
                  onClick={() => void publish(c.id)}
                  className="px-2 py-1 rounded-md bg-slate-800 text-white text-xs"
                >
                  Publish
                </button>
              )}
              <button
                onClick={() => void remove(c.id)}
                className="px-2 py-1 rounded-md bg-red-500 text-white text-xs"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {circulars.length === 0 && (
          <p className="p-4 text-sm text-slate-500">No circulars yet.</p>
        )}
      </div>
    </div>
  );
};

export default CircularsPage;

