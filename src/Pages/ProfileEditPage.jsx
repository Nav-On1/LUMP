import { useState, useEffect } from "react";
import {
  User,
  Hash,
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  ArrowLeft
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_BASE;

const JOB_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mobile App Developer",
  "DevOps Engineer",
  "Data Engineer",
  "QA Engineer",
  "UI/UX Designer"
];

function EditProfilePage({ onNavigate }) {

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    jobRole: "",
    experienceLevel: "FRESHER",
    experienceYears: "",
    education: "",
    location: ""
  });

  // 🔥 NEW STATES (POPUP FEATURE)
  const [showPopup, setShowPopup] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");
  const [companies, setCompanies] = useState([]);

  const update = (key, value) =>
    setForm(prev => ({ ...prev, [key]: value }));


  /* LOAD PROFILE */
  useEffect(() => {
    const loadProfile = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) return;

      try {
        const res = await fetch(`${API_BASE}/profile/${userId}`);
        if (!res.ok) return;

        const data = await res.json();

        setForm({
          fullName: data.fullName,
          username: data.username,
          email: data.email,
          jobRole: data.jobRole,
          experienceLevel: data.experienceLevel,
          experienceYears: data.experienceYears,
          education: data.education,
          location: data.location
        });

      } catch (err) {
        console.error(err);
      }
    };

    loadProfile();
  }, []);


  /* UPDATE PROFILE */
  const handleUpdate = async () => {

    const userId = localStorage.getItem("userId");

    const payload = {
      ...form,
      experienceYears:
        form.experienceLevel === "EXPERIENCED"
          ? Number(form.experienceYears)
          : 0,

      // 🔥 EXTRA DATA (frontend only for now)
      skills,
      preferredCompanies: companies
    };

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/profile/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        alert("Update failed");
        setLoading(false);
        return;
      }

      alert("Profile updated successfully");
      onNavigate("dashboard");

    } catch (err) {
      console.error(err);
      alert("Server error");
    }

    setLoading(false);
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">

        <button
          onClick={() => onNavigate("dashboard")}
          className="flex items-center gap-2 text-sm text-slate-600 mb-4"
        >
          <ArrowLeft size={16} />
          Back
        </button>

        <h2 className="text-xl font-bold text-slate-800">
          Edit Profile
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Update your personal information.
        </p>

        <div className="space-y-4">

          <Input icon={<User size={16} />} placeholder="Full Name"
            value={form.fullName}
            onChange={(v) => update("fullName", v)} />

          <Input icon={<Hash size={16} />} placeholder="Username"
            value={form.username}
            onChange={(v) => update("username", v)} />

          <SelectInput
            icon={<Briefcase size={16} />}
            value={form.jobRole}
            onChange={(v) => update("jobRole", v)}
          />

          <div className="grid grid-cols-2 gap-2">
            {["FRESHER", "EXPERIENCED"].map(level => (
              <button
                key={level}
                onClick={() => update("experienceLevel", level)}
                className={`py-2 rounded-lg text-sm border ${
                  form.experienceLevel === level
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600"
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          {form.experienceLevel === "EXPERIENCED" && (
            <Input
              icon={<Briefcase size={16} />}
              placeholder="Years of Experience"
              value={form.experienceYears}
              onChange={(v) => update("experienceYears", v)}
            />
          )}

          <Input icon={<GraduationCap size={16} />}
            placeholder="Education / College"
            value={form.education}
            onChange={(v) => update("education", v)} />

          <Input icon={<MapPin size={16} />}
            placeholder="Current Location"
            value={form.location}
            onChange={(v) => update("location", v)} />

          <Input icon={<Mail size={16} />}
            placeholder="Email Address"
            value={form.email}
            onChange={(v) => update("email", v)} />

          {/* 🔥 POPUP BUTTON */}
          <button
            onClick={() => setShowPopup(true)}
            className="w-full bg-blue-600 text-white py-2 rounded-xl"
          >
            Add Skills & Preferences
          </button>

          <button
            onClick={handleUpdate}
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-xl font-semibold"
          >
            {loading ? "Updating..." : "Update Profile"}
          </button>

        </div>
      </div>

      {/* 🔥 POPUP PANEL */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex">

          <div className="flex-1 bg-black/40" onClick={() => setShowPopup(false)} />

          <div className="w-80 bg-white p-5 shadow-xl">

            <h3 className="text-lg font-bold mb-4">Skills & Preferences</h3>

            {/* SKILLS */}
            <div>
              <p className="text-sm font-semibold mb-1">Skills</p>
              <div className="flex gap-2">
                <input
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  className="border p-2 flex-1 rounded"
                />
                <button
                  onClick={() => {
                    if (!skillInput.trim()) return;
                    setSkills([...skills, skillInput]);
                    setSkillInput("");
                  }}
                  className="bg-blue-600 text-white px-3 rounded"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map((s, i) => (
                  <span key={i} className="bg-blue-100 px-2 py-1 text-xs rounded">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* COMPANIES */}
            <div className="mt-5">
              <p className="text-sm font-semibold mb-1">Preferred Companies</p>

              <select
                className="w-full border p-2 rounded"
                onChange={(e) => {
                  const val = e.target.value;
                  if (val && !companies.includes(val)) {
                    setCompanies([...companies, val]);
                  }
                }}
              >
                <option value="">Select Company</option>
                <option>Google</option>
                <option>Microsoft</option>
                <option>Amazon</option>
                <option>TCS</option>
                <option>Infosys</option>
              </select>

              <div className="flex flex-wrap gap-2 mt-2">
                {companies.map((c, i) => (
                  <span key={i} className="bg-green-100 px-2 py-1 text-xs rounded">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* FOCUS */}
            <div className="mt-5">
              <p className="text-sm font-semibold mb-1">Focus Areas</p>

              {["Frontend","Backend","Cloud","AI","DevOps"].map(tag => (
                <button
                  key={tag}
                  onClick={() => {
                    if (!skills.includes(tag)) {
                      setSkills([...skills, tag]);
                    }
                  }}
                  className="border px-2 py-1 text-xs rounded mr-2 mt-2"
                >
                  {tag}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowPopup(false)}
              className="w-full mt-6 bg-green-600 text-white py-2 rounded"
            >
              Save
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

/* INPUT */
function Input({ icon, placeholder, value, onChange }) {
  return (
    <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
      {icon}
      <input
        className="w-full outline-none text-sm"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

/* SELECT */
function SelectInput({ icon, value, onChange }) {
  return (
    <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
      {icon}
      <select
        className="w-full outline-none text-sm bg-transparent"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Target Job Role</option>
        {JOB_ROLES.map(role => (
          <option key={role} value={role}>{role}</option>
        ))}
      </select>
    </div>
  );
}

export default EditProfilePage;