import React, { useEffect, useState } from "react";
import api from "../api/client";

interface Student {
  id: number;
  name: string;
  registerNumber: string;
}

interface Fee {
  totalFee: number;
  paidFee: number;
  balanceFee: number;
}

const FeesPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedId, setSelectedId] = useState<number | "">("");
  const [fee, setFee] = useState<Fee | null>(null);
  const [totalFee, setTotalFee] = useState<number | "">("");
  const [paidFee, setPaidFee] = useState<number | "">("");
  

  useEffect(() => {
    const loadStudents = async () => {
      const res = await api.get<Student[]>("/students");
      setStudents(res.data);
    };
    void loadStudents();
  }, []);

  const loadFee = async (studentId: number) => {
    try {
      const res = await api.get<Fee>(`/fees/${studentId}`);
      setFee(res.data);
      setTotalFee(res.data.totalFee);
      setPaidFee(res.data.paidFee);
    } catch {
      setFee(null);
      setTotalFee("");
      setPaidFee("");
    }
  };

  const handleSelect = async (idStr: string) => {
    const id = idStr ? Number(idStr) : "";
    setSelectedId(id);
    if (typeof id === "number") {
      await loadFee(id);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof selectedId !== "number" || totalFee === "" || paidFee === "") return;
    const res = await api.post<Fee>(`/fees/${selectedId}`, {
      totalFee,
      paidFee
    });
    setFee(res.data);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Fees</h1>
      <div className="bg-white p-4 rounded-lg shadow space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Select student
          </label>
          <select
            className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
            value={selectedId}
            onChange={(e) => void handleSelect(e.target.value)}
          >
            <option value="">Select</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({s.registerNumber})
              </option>
            ))}
          </select>
        </div>
        {typeof selectedId === "number" && (
          <form onSubmit={save} className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Total Fee
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                value={totalFee}
                onChange={(e) =>
                  setTotalFee(e.target.value ? Number(e.target.value) : "")
                }
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Paid Fee
              </label>
              <input
                type="number"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                value={paidFee}
                onChange={(e) =>
                  setPaidFee(e.target.value ? Number(e.target.value) : "")
                }
              />
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
              >
                Save
              </button>
            </div>
            {fee && (
              <div className="md:col-span-3 text-sm text-slate-700">
                <p>Total: {fee.totalFee}</p>
                <p>Paid: {fee.paidFee}</p>
                <p>Balance: {fee.balanceFee}</p>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default FeesPage;

