import React, { useEffect, useState } from "react";
import api from "../api/client";

interface StudentItem {
  id: number;
  name: string;
  registerNumber: string;
  academicYear: number;
}

const AttendancePage: React.FC = () => {
  const [date, setDate] = useState<string>(() => new Date().toISOString().slice(0, 10));
  const [hour, setHour] = useState(1);
  const [subjectCode, setSubjectCode] = useState("");
  const [year, setYear] = useState(1);
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [presentIds, setPresentIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    const loadStudents = async () => {
      const res = await api.get<StudentItem[]>("/students", { params: { year } });
      setStudents(res.data);
      setPresentIds(new Set(res.data.map((s) => s.id)));
    };
    void loadStudents();
  }, [year]);

  const togglePresent = (id: number) => {
    setPresentIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/attendance/record", {
      date,
      hourNumber: hour,
      subjectCode,
      students: students.map((s) => ({
        studentId: s.id,
        present: presentIds.has(s.id)
      }))
    });
    alert("Attendance recorded");
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Attendance</h1>
      <form
        onSubmit={submit}
        className="bg-white p-4 rounded-lg shadow space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Date
            </label>
            <input
              type="date"
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Hour
            </label>
            <select
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6, 7].map((h) => (
                <option key={h} value={h}>
                  {h}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Subject Code
            </label>
            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={subjectCode}
              onChange={(e) => setSubjectCode(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Academic Year
            </label>
            <select
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
            >
              {[1, 2, 3, 4].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="border-t border-slate-200 pt-4">
          <h2 className="text-sm font-semibold text-slate-700 mb-2">
            Students ({students.length})
          </h2>
          <div className="max-h-80 overflow-y-auto border border-slate-200 rounded-md">
            {students.map((s) => (
              <label
                key={s.id}
                className="flex items-center justify-between px-3 py-2 border-b last:border-b-0 border-slate-100 text-sm"
              >
                <span>
                  <span className="font-medium">{s.name}</span>{" "}
                  <span className="text-slate-500 text-xs">
                    ({s.registerNumber})
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={presentIds.has(s.id)}
                  onChange={() => togglePresent(s.id)}
                  className="h-4 w-4 text-slate-800"
                />
              </label>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
        >
          Save Attendance
        </button>
      </form>
    </div>
  );
};

export default AttendancePage;

