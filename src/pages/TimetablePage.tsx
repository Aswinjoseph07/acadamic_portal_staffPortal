import React, { useEffect, useState } from "react";
import api from "../api/client";

interface TimetableEntry {
  id: number;
  department: string;
  year: number;
  dayOfWeek: number;
  hourNumber: number;
  subjectName: string;
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const TimetablePage: React.FC = () => {
  const [department, setDepartment] = useState("CSE");
  const [year, setYear] = useState(1);
  const [tableData, setTableData] = useState<{ [key: string]: string }>({});
  const [entries, setEntries] = useState<TimetableEntry[]>([]);

  const load = async () => {
    try {
      const res = await api.get<TimetableEntry[]>("/timetable", {
        params: { department, year }
      });
      setEntries(res.data);
    } catch (error) {
      console.error("Error loading timetable", error);
    }
  };

  useEffect(() => {
    load();
  }, [department, year]);

  const updateCell = async (
    dayIndex: number,
    hour: number,
    subjectName: string
  ) => {
    try {
      await api.post("/timetable", {
        department,
        year,
        dayOfWeek: dayIndex,
        hourNumber: hour,
        subjectName
      });

      await load();
    } catch (error) {
      console.error("Error updating timetable", error);
    }
  };

  const saveTimetable = async () => {
  try {
    const requests = Object.entries(tableData).map(([key, value]) => {
      const [dayIndex, hour] = key.split("-").map(Number);

      return api.post("/timetable", {
        department,
        year,
        dayOfWeek: dayIndex,
        hourNumber: hour,
        subjectName: value
      });
    });

    await Promise.all(requests);

    setTableData({});
    await load();

    alert("Timetable saved successfully!");
  } catch (error) {
    console.error("Error saving timetable", error);
  }
};

  const getSubject = (dayIndex: number, hour: number) =>
    entries.find(
      (e) => e.dayOfWeek === dayIndex && e.hourNumber === hour
    )?.subjectName ?? "";

  return (
    <div className="space-y-4">

      {/* Title */}
      <h1 className="text-xl font-semibold text-slate-800">
        Timetable
      </h1>

      {/* Filters */}
      <div className="flex gap-4 bg-white p-4 rounded-lg shadow items-end">
        
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Department
          </label>
          <input
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Year
          </label>
          <select
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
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

      {/* Timetable */}
      <div className="bg-white rounded-lg shadow overflow-auto">

        <table className="min-w-full border border-slate-200">

          <thead>
            <tr className="bg-slate-50">
              <th className="px-3 py-2 text-xs font-semibold text-slate-600 border-b border-slate-200">
                Day / Hour
              </th>

              {Array.from({ length: 7 }, (_, i) => i + 1).map((h) => (
                <th
                  key={h}
                  className="px-3 py-2 text-xs font-semibold text-slate-600 border-b border-l border-slate-200"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {days.slice(0, 6).map((day, dayIndex) => (
              <tr key={day}>

                <td className="px-3 py-2 text-xs font-semibold text-slate-700 border-t border-slate-200">
                  {day}
                </td>

                {Array.from({ length: 7 }, (_, i) => i + 1).map((h) => {
                  const subject = getSubject(dayIndex, h);

                  return (
                    <td
                      key={h}
                      className="px-2 py-1 border-t border-l border-slate-200 align-top"
                    >

                      <input
                        className="w-full text-xs border border-slate-300 rounded-md px-2 py-1"
                        value={tableData[`${dayIndex}-${h}`] ?? subject}
onChange={(e) => {
  const key = `${dayIndex}-${h}`;
  setTableData({
    ...tableData,
    [key]: e.target.value
  });
}}
                      />

                    </td>
                  );
                })}
                

              </tr>

            ))}
          </tbody>

        </table>
        <div className="flex justify-center">
  <button
    onClick={saveTimetable}
    className="px-4 py-2 m-4 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
  >
    Save Timetable
  </button>
</div>

      </div>

    </div>
  );
};

export default TimetablePage;