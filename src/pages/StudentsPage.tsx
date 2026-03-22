import React, { useEffect, useState } from "react";
import api from "../api/client";

interface Student {
  id: number;
  name: string;
  registerNumber: string;
  department: string;
  academicYear: number;
  phone?: string;
  fatherName: string;
  fatherPhone: string;
  motherName: string;
  email: string;
}

const emptyForm: Omit<Student, "id"> & { username: string; password: string } = {
  name: "",
  registerNumber: "",
  department: "",
  academicYear: 1,
  phone: "",
  fatherName:"",
  fatherPhone:"",
  motherName:"",
  email:"",
  username: "",
  password: ""
};

const StudentsPage: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [yearFilter, setYearFilter] = useState<number | "">("");
  const [search, setSearch] = useState("");

  const [form, setForm] = useState<typeof emptyForm>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadStudents = async () => {
    const params: any = {};
    if (yearFilter) params.year = yearFilter;
    if (search) params.search = search;

    const res = await api.get<Student[]>("/students", { params });
    setStudents(res.data);
  };

  useEffect(() => {
    void loadStudents();
  }, []);

  const startCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const startEdit = (student: Student) => {
    setEditingId(student.id);
    setForm({
      name: student.name,
      registerNumber: student.registerNumber,
      department: student.department,
      academicYear: student.academicYear,
      phone: student.phone ?? "",
      fatherName: student.fatherName,
      fatherPhone: student.fatherPhone,
      motherName: student.motherName,
      email: student.email,
      username: "",
      password: ""
    });
    setShowForm(true);
  };

  const submitForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingId == null) {
      await api.post("/students", form);
    } else {
      const { username, password, ...update } = form;
      await api.put(`/students/${editingId}`, update);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    await loadStudents();
  };

  const deleteStudent = async (id: number) => {
    if (!window.confirm("Delete this student?")) return;
    await api.delete(`/students/${id}`);
    await loadStudents();
  };

  const applyFilters = async () => {
    await loadStudents();
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-slate-800">Students</h1>

        <button
          onClick={startCreate}
          className="px-4 py-2 rounded-md bg-slate-800 text-white text-sm font-medium hover:bg-slate-900"
        >
          Add Student
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-end bg-white p-4 rounded-lg shadow">
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Search
          </label>

          <input
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
            placeholder="Name or Register No"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Year
          </label>

          <select
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
            value={yearFilter}
            onChange={(e) =>
              setYearFilter(e.target.value ? Number(e.target.value) : "")
            }
          >
            <option value="">All</option>
            <option value={1}>1st</option>
            <option value={2}>2nd</option>
            <option value={3}>3rd</option>
            <option value={4}>4th</option>
          </select>
        </div>

        <button
          onClick={applyFilters}
          className="px-4 py-2 rounded-md bg-slate-700 text-white text-sm font-medium hover:bg-slate-800"
        >
          Apply
        </button>
      </div>

      {/* Student Form */}
      {showForm && (
        <form
          onSubmit={submitForm}
          className="bg-white p-4 rounded-lg shadow grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Name
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Register No
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.registerNumber}
              onChange={(e) =>
                setForm({ ...form, registerNumber: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Department
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value })
              }
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Academic Year
            </label>

            <select
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.academicYear}
              onChange={(e) =>
                setForm({ ...form, academicYear: Number(e.target.value) })
              }
            >
              <option value={1}>1st</option>
              <option value={2}>2nd</option>
              <option value={3}>3rd</option>
              <option value={4}>4th</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Phone
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

           <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              fatherName
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.fatherName}
              onChange={(e) => setForm({ ...form, fatherName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              fatherPhone
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.fatherPhone}
              onChange={(e) => setForm({ ...form, fatherPhone: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              motherName
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.motherName}
              onChange={(e) => setForm({ ...form, motherName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              email
            </label>

            <input
              className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          {/* Only show username/password for new student */}
          {editingId == null && (
            <>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Username
                </label>

                <input
                  className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                  value={form.username}
                  onChange={(e) =>
                    setForm({ ...form, username: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Password
                </label>

                <input
                  type="password"
                  className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                  value={form.password}
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                />
              </div>
            </>
          )}

          <div className="md:col-span-3 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(emptyForm);
                setShowForm(false);
              }}
              className="px-3 py-2 rounded-md border border-slate-300 text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700"
            >
              {editingId == null ? "Create" : "Update"}
            </button>
          </div>
        </form>
      )}

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Name</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Register No</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Dept</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Year</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">Phone</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">fatherName</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">fatherPhone</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">motherName</th>
              <th className="px-4 py-2 text-left text-xs font-semibold text-slate-600">email</th>
              <th className="px-4 py-2 text-right text-xs font-semibold text-slate-600">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {students.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className="px-4 py-2 text-sm">{s.name}</td>
                <td className="px-4 py-2 text-sm">{s.registerNumber}</td>
                <td className="px-4 py-2 text-sm">{s.department}</td>
                <td className="px-4 py-2 text-sm">{s.academicYear}</td>
                <td className="px-4 py-2 text-sm">{s.phone}</td>
                <td className="px-4 py-2 text-sm">{s.fatherName}</td>
                <td className="px-4 py-2 text-sm">{s.fatherPhone}</td>
                <td className="px-4 py-2 text-sm">{s.motherName}</td>
                <td className="px-4 py-2 text-sm">{s.email}</td>
                <td className="px-4 py-2 text-sm text-right space-x-2">
                  <button
                    onClick={() => startEdit(s)}
                    className="px-2 py-1 rounded-md border border-slate-300 text-xs"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => void deleteStudent(s.id)}
                    className="px-2 py-1 rounded-md bg-red-500 text-white text-xs"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default StudentsPage;