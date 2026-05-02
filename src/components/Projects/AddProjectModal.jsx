import { useState } from "react";

function AddProjectModal({ onClose, onSave }) {

  const [form, setForm] = useState({
    title: "",
    type: "solo",
    github: "",
    description: "",
    startDate: "",
    endDate: "",
    file: null
  });

  const update = (key, value) =>
    setForm(prev => ({ ...prev, [key]: value }));


  const calculateDuration = () => {
    if (!form.startDate || !form.endDate) return "-";

    const start = new Date(form.startDate);
    const end = new Date(form.endDate);

    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    return diff > 0 ? `${diff} days` : "-";
  };


  const handleSave = () => {

    if (!form.title.trim()) return;

    onSave({
      ...form,
      duration: calculateDuration()
    });

    onClose();
  };

  return (

    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

      <div className="bg-white w-[420px] rounded-xl shadow-xl p-6">

        <h2 className="text-lg font-bold mb-4">
          Add New Project
        </h2>

        {/* Title */}

        <label className="text-sm text-slate-600">
          Project Title
        </label>

        <input
          type="text"
          placeholder="e.g. Interactive Dashboard UI"
          value={form.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        {/* Project Type */}

        <label className="text-sm text-slate-600">
          Project Type
        </label>

        <div className="flex gap-4 mb-4">

          <label className="flex items-center gap-2">

            <input
              type="radio"
              checked={form.type === "solo"}
              onChange={() => update("type", "solo")}
            />

            Solo Project

          </label>

          <label className="flex items-center gap-2">

            <input
              type="radio"
              checked={form.type === "team"}
              onChange={() => update("type", "team")}
            />

            Team Project

          </label>

        </div>

        {/* GitHub */}

        <label className="text-sm text-slate-600">
          GitHub Link
        </label>

        <input
          type="text"
          placeholder="https://github.com/user/repo"
          value={form.github}
          onChange={(e) => update("github", e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        {/* Description */}

        <label className="text-sm text-slate-600">
          Brief Description (for Resume)
        </label>

        <textarea
          placeholder="Short summary..."
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        {/* File Upload */}

        <label className="text-sm text-slate-600">
          Upload Detailed Documentation
        </label>

        <input
          type="file"
          onChange={(e) => update("file", e.target.files[0])}
          className="mb-4"
        />

        {/* Dates */}

        <div className="grid grid-cols-2 gap-4 mb-4">

          <div>

            <label className="text-sm text-slate-600">
              Start Date
            </label>

            <input
              type="date"
              value={form.startDate}
              onChange={(e) => update("startDate", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />

          </div>

          <div>

            <label className="text-sm text-slate-600">
              End Date
            </label>

            <input
              type="date"
              value={form.endDate}
              onChange={(e) => update("endDate", e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />

          </div>

        </div>

        {/* Duration */}

        <label className="text-sm text-slate-600">
          Calculated Duration
        </label>

        <div className="border rounded-lg px-3 py-2 mb-6 bg-slate-100">
          {calculateDuration()}
        </div>

        {/* Buttons */}

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Save Project
          </button>

        </div>

      </div>

    </div>
  );
}

export default AddProjectModal;