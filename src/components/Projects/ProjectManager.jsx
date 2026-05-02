import { useState, useEffect } from "react";
import { Plus, Trash2, Pencil } from "lucide-react";
const API_BASE = import.meta.env.VITE_API_BASE;

function ProjectManager({userProfile}) {

  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState(25 * 60); // seconds
const [isRunning, setIsRunning] = useState(false);

const formatTime = (seconds) => {

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  return `${mins}:${secs.toString().padStart(2, "0")}`;
};
const handleStart = () => setIsRunning(true);

const handleReset = () => {
  setTime(25 * 60);
  setIsRunning(false);
};
const getTimerColor = () => {

  if (time > 15 * 60) return "bg-green-100";
  if (time > 5 * 60) return "bg-yellow-100";
  if (time > 0) return "bg-red-100";

  return "bg-red-300"; // time over
};

  const [form, setForm] = useState({
    title: "",
    type: "solo",
    github: "",
    description: "",
    startDate: "",
    endDate: "",
    file: null,
    userID:"",
  });


const getStatusColor = (status) => {
  if (status === "completed") return "bg-green-200 border-green-500";
  if (status === "progress") return "bg-yellow-200 border-yellow-500";
  if (status === "hold") return "bg-red-200 border-red-500";

  return "bg-white";
};
  const update = (key, value) =>
    setForm(prev => ({ ...prev, [key]: value }));


  const calculateDuration = () => {

    if (!form.startDate || !form.endDate) return "-";

    const start = new Date(form.startDate);
    const end = new Date(form.endDate);

    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    return diff > 0 ? `${diff} days` : "-";
  };
  useEffect(() => {

  if (userProfile?.id) {
    loadProjects();
  }

}, [userProfile]);
const loadProjects = async () => {
  try {

    const response = await fetch(`${API_BASE}/projects/user/${userProfile.id}`);

    if (!response.ok) {
      console.error("Failed to fetch projects");
      return;
    }

    const data = await response.json();

    setProjects(data);

  } catch (error) {
    console.error("Error loading projects:", error);
  }
};
const handleAddProject = async () => {

  const formData = new FormData();

  formData.append("Title", form.title);
  formData.append("Type", form.type);
  formData.append("Github", form.github);
  formData.append("Description", form.description);
  formData.append("StartDate", form.startDate);
  formData.append("EndDate", form.endDate);
  formData.append("Duration", calculateDuration());
  formData.append("UserId", userProfile.id);

  if (form.file) {
    formData.append("File", form.file);
  }

  const url = editId
    ? `${API_BASE}/projects/${editId}`
    : `${API_BASE}/projects`;

  const method = editId ? "PUT" : "POST";

  const response = await fetch(url, {
    method,
    body: formData
  });

  const savedProject = await response.json();

  if (editId) {

    setProjects(projects.map(p =>
      p.id === editId ? savedProject : p
    ));

  } else {

    setProjects([...projects, savedProject]);

  }

  setEditId(null);
  setShowModal(false);
};

const startEdit = (project) => {

  setForm({
    title: project.title,
    type: project.type,
    github: project.github,
    description: project.description,
    startDate: project.startDate?.split("T")[0],
    endDate: project.endDate?.split("T")[0],
    file: null
  });

  setEditId(project.id);
  setShowModal(true);
};

  const handleDelete = (id) => {
    setProjects(projects.filter(p => p.id !== id));
  };
 const resetForm = () => {
  setForm({
    title: "",
    type: "solo",
    github: "",
    description: "",
    startDate: "",
    endDate: "",
    file: null
  });

  setEditId(null);
};
const getStatusBg = (status) => {

  if (status === "completed")
    return "bg-green-50 border-green-500";

  if (status === "progress")
    return "bg-yellow-50 border-yellow-500";

  if (status === "hold")
    return "bg-red-50 border-red-500";

  return "bg-white";
};
const getProgress = (startDate, endDate) => {

  if (!startDate || !endDate) return 0;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const today = new Date();

  const total = end - start;
  const passed = today - start;

  const percent = (passed / total) * 100;

  return Math.min(Math.max(percent, 0), 100);
};

const getProgressColor = (percent) => {

  if (percent < 40) return "bg-green-500";
  if (percent < 70) return "bg-yellow-500";
  if (percent < 90) return "bg-orange-500";

  return "bg-red-500";
};
const updateProjectStatus = async (id, status) => {

  try {

    const response = await fetch(`${API_BASE}/projects/status/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ Status: status }) // IMPORTANT
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("Server Error:", error);
      throw new Error("Status update failed");
    }

    const updatedProject = await response.json();

    setProjects(prev =>
      prev.map(p => p.id === id ? updatedProject : p)
    );

  } catch (error) {
    console.error("Status Update Error:", error);
  }
};
const getDaysLeft = (endDate) => {

  const diff = Math.ceil(
    (new Date(endDate) - new Date()) / (1000 * 60 * 60 * 24)
  );

  if (diff <= 0) return "Completed";

  return diff;
};

useEffect(() => {

  let timer;

  if (isRunning && time > 0) {
    timer = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);
  }

  if (time === 0) {
    setIsRunning(false);
  }

  return () => clearInterval(timer);

}, [isRunning, time]);

  const total = projects.length;
  const completed = projects.filter(p => p.status === "completed").length;
  const progress = projects.filter(p => p.status === "progress").length;
  const ideas = projects.filter(p => p.status === "hold").length;
  const newprojects = projects.filter(p => p.status === "new").length;


  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      {/* TOP GRID */}

      <div className="grid grid-cols-3 gap-6 mb-10">

        {/* LEFT SECTION */}

        <div className="col-span-2 grid grid-cols-2 gap-6">

          {/* TOTAL */}

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500">TOTAL PROJECTS</p>
            <h2 className="text-3xl font-bold">{total}</h2>
          </div>
             {/*not Start*/}

          <div className="bg-white p-6 rounded-xl shadow">
            <p className="text-sm text-slate-500">New </p>
            <h2 className="text-3xl font-bold">{newprojects}</h2>
          </div>
          {/* COMPLETED */}

          <div className="bg-white p-6 rounded-xl shadow border-r-4 border-green-500">
            <p className="text-sm text-green-600">COMPLETED</p>
            <h2 className="text-3xl font-bold">{completed}</h2>
          </div>

          {/* IN PROGRESS */}

          <div className="bg-white p-6 rounded-xl shadow border-r-4 border-orange-400">
            <p className="text-sm text-orange-500">IN PROGRESS</p>
            <h2 className="text-3xl font-bold">{progress}</h2>
          </div>

          {/* IDEAS */}

          <div className="bg-white p-6 rounded-xl shadow border-r-4 border-purple-500">
            <p className="text-sm text-purple-600">Hold</p>
            <h2 className="text-3xl font-bold">{ideas}</h2>
          </div>

        </div>

        {/* FOCUS MODE */}
<div className={`rounded-xl shadow p-6 text-center transition-all duration-500 ${getTimerColor()}`}>

  <h3 className="font-semibold mb-4">
    ⚡ Focus Mode
  </h3>

  <div className="w-40 h-40 mx-auto flex items-center justify-center rounded-full border-8 border-slate-300 mb-4">

    <span className="text-3xl font-bold">
      {formatTime(time)}
    </span>

  </div>

  <div className="flex justify-center gap-3">

    <button
      onClick={handleStart}
      className="bg-purple-600 text-white px-4 py-2 rounded-lg"
    >
      Start
    </button>

    <button
      onClick={handleReset}
      className="bg-gray-400 text-white px-4 py-2 rounded-lg"
    >
      Reset
    </button>

  </div>

</div>

      </div>

      {/* ACTIVE PROJECT HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-bold">
          Active Projects
        </h2>

        <button
        
          onClick={() => {resetForm(); setShowModal(true)}}
          className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg"
        >
          <Plus size={18} />
          New Project
        </button>

      </div>


      {/* PROJECT LIST */}

      <div className="grid gap-4">

        {projects.length === 0 && (
          <p className="text-slate-500">
            No projects yet
          </p>
        )}

        {projects.map(project => {
             const percent = getProgress(project.startDate, project.endDate);
             return(
          <div
  key={project.id}
  className={`flex justify-between items-center p-4 rounded-xl shadow border-l-4 transition-all duration-500 
  ${getStatusBg(project.status)}`}
>

  {/* LEFT */}
  <div className="flex-1">

    <h3 className="font-semibold text-lg">
      {project.title}
    </h3>

    <p className="text-sm text-slate-500">
      {project.description}
    </p>

    {/* PROGRESS BAR */}
    <div className="w-full bg-slate-200 h-2 rounded mt-2 overflow-hidden">
      <div
        className={`h-2 transition-all duration-700 ${getProgressColor(percent)}`}
        style={{ width: `${percent}%` }}
      ></div>
    </div>

    <p className="text-xs text-slate-500 mt-1">
      {getDaysLeft(project.endDate)} days left
    </p>

  </div>

  {/* CENTER BUTTONS */}
  <div className="flex gap-2 mx-6">

    <button
      onClick={() => updateProjectStatus(project.id, "hold")}
      className="px-3 py-1 text-xs bg-red-500 text-white rounded hover:scale-105 transition"
    >
      Hold
    </button>

    <button
      onClick={() => updateProjectStatus(project.id, "progress")}
      className="px-3 py-1 text-xs bg-yellow-500 text-white rounded hover:scale-105 transition"
    >
      Progress
    </button>

    <button
      onClick={() => updateProjectStatus(project.id, "completed")}
      className="px-3 py-1 text-xs bg-green-600 text-white rounded hover:scale-105 transition"
    >
      completed
    </button>

  </div>

  {/* RIGHT ACTIONS */}
  <div className="flex gap-3">

    <button
      onClick={() => startEdit(project)}
      className="text-blue-500 hover:scale-110 transition"
    >
      <Pencil size={18} />
    </button>

    <button
      onClick={() => handleDelete(project.id)}
      className="text-red-500 hover:scale-110 transition"
    >
      <Trash2 size={20} />
    </button>

  </div>

</div>
        )

})}

      </div>


       {/* MODAL */}

      {showModal && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white w-[420px] p-6 rounded-xl shadow-xl">

            <h3 className="text-lg font-bold mb-4">
              Add New Project
            </h3>

            {/* TITLE */}

            <input
              type="text"
              placeholder="Project Title"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />


            {/* TYPE */}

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


            {/* GITHUB */}

            <input
              type="text"
              placeholder="GitHub Link"
              value={form.github}
              onChange={(e) => update("github", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />


            {/* DESCRIPTION */}

            <textarea
              placeholder="Brief Description"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />


            {/* FILE */}

            <input
              type="file"
              onChange={(e) => update("file", e.target.files[0])}
              className="mb-4"
            />


            {/* DATES */}

            <div className="grid grid-cols-2 gap-3 mb-4">

              <input
                type="date"
                value={form.startDate}
                onChange={(e) => update("startDate", e.target.value)}
                className="border rounded-lg px-3 py-2"
              />

              <input
                type="date"
                value={form.endDate}
                onChange={(e) => update("endDate", e.target.value)}
                className="border rounded-lg px-3 py-2"
              />

            </div>


            {/* DURATION */}

            <div className="border rounded-lg px-3 py-2 mb-6 bg-slate-100">
              Duration: {calculateDuration()}
            </div>


            {/* BUTTONS */}

            <div className="flex justify-end gap-2">

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-slate-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleAddProject}
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Save Project
              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );
}

export default ProjectManager;