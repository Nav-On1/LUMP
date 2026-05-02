import { useState } from "react";
const API_BASE = import.meta.env.VITE_API_BASE;

import {
  User,
  Hash,
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowLeft
} from "lucide-react";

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

function RegisterPage({ onNavigate }) {
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    jobRole: "",
    experienceLevel: "FRESHER",
    experienceYears: "",
    education: "",
    location: "",
    passwordHash: ""
  });

  const update = (key, value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async () => {
    if (!form.email || !form.password) {
      alert("Email and password are required.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    const payload = {
      fullName: form.name,
      username: form.username,
      email: form.email,
      passwordHash: form.password,
      jobRole: form.role,
      experienceLevel: form.experienceLevel.toUpperCase(),
      experienceYears:
        form.experienceLevel === "Experienced"
          ? Number(form.experienceYears)
          : 0,
      education: form.education,
      location: form.location
    };

    try {
      const response = await fetch(`${API_BASE}/profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        alert("Registration failed.");
        setLoading(false);
        return;
      }

      localStorage.setItem("userId", data.userId);
      alert("Account created successfully!");
      onNavigate("login");

    } catch (err) {
      alert("Server error.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-main-gradient">

      {/* LEFT SIDE */}
    <div className="hidden md:flex w-1/2 
bg-[linear-gradient(135deg,#6B7075,#565A5E,#3F4448)]
text-white p-10 flex-col justify-center">

  <h1 className="text-4xl font-bold mb-4 leading-tight">
    Build Your Career Faster
  </h1>

  <p className="text-gray-300 leading-relaxed mb-8 max-w-md text-base">
    Create your profile, track your skills, and grow faster with a clean and modern platform.
  </p>

 <div className="space-y-5 text-base">
    <Feature title="Smart Roadmap" desc="Clear path based on your role" />
    <Feature title="Skill Tracking" desc="Monitor your growth daily" />
    <Feature title="Job Insights" desc="Stay updated with demand" />
  </div>

  <div className="mt-10 text-xs text-gray-400 tracking-wide">
    Trusted by developers 🚀
  </div>
</div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center px-4">

        <div className="w-full max-w-md bg-white/90 backdrop-blur-md border border-surface-border rounded-2xl shadow-card p-6">

          <button
            onClick={() => onNavigate("landing")}
            className="flex items-center gap-2 text-sm text-text-secondary mb-4 hover:text-text-primary transition"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>

          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Create Account
          </h2>

          {/* SOCIAL ICONS */}
          <div className="flex items-center justify-between mt-3 mb-4">
            <span className="text-sm text-text-muted">Quick signup</span>

            <div className="flex gap-2">
              <button className="p-2 rounded-lg border border-surface-border hover:bg-surface-muted transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" className="w-4 h-4" />
              </button>

              <button className="p-2 rounded-lg border border-surface-border hover:bg-surface-muted transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg" className="w-4 h-4" />
              </button>

              <button className="p-2 rounded-lg border border-surface-border hover:bg-surface-muted transition">
                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4">

            <Input icon={<User size={16} />} placeholder="Full Name"
              value={form.name} onChange={(v) => update("name", v)} />

            <Input icon={<Hash size={16} />} placeholder="Username"
              value={form.username} onChange={(v) => update("username", v)} />

            <SelectInput icon={<Briefcase size={16} />}
              value={form.role}
              onChange={(v) => update("role", v)}
            />

            <div className="grid grid-cols-2 gap-2">
              {["Fresher", "Experienced"].map((level) => (
                <button
                  key={level}
                  onClick={() => update("experienceLevel", level)}
                  className={`py-2 rounded-xl text-sm border transition-all ${
                    form.experienceLevel === level
                      ? "bg-accent text-black shadow"
                      : "text-text-secondary hover:bg-surface-muted border-surface-border"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>

            {form.experienceLevel === "Experienced" && (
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

            <PasswordInput
              placeholder="Password"
              value={form.password}
              show={showPwd}
              onToggle={() => setShowPwd(!showPwd)}
              onChange={(v) => update("password", v)}
            />

            <PasswordInput
              placeholder="Confirm Password"
              value={form.confirmPassword}
              show={showConfirmPwd}
              onToggle={() => setShowConfirmPwd(!showConfirmPwd)}
              onChange={(v) => update("confirmPassword", v)}
            />

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full mt-2 bg-accent text-black py-2.5 rounded-xl font-semibold 
              hover:bg-accent-strong transition-all duration-200 
              active:scale-[0.98] shadow-card hover:shadow-hover disabled:opacity-60"
            >
              {loading ? "Creating..." : "Create Account"}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

/* FEATURE */

function Feature({ title, desc }) {
  return (
    <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm">
      <h3 className="font-semibold text-base">{title}</h3>
      <p className="text-sm text-gray-300">{desc}</p>
    </div>
  );
}

/* INPUT */

function Input({ icon, placeholder, value, onChange }) {
  return (
    <div className="flex items-center gap-2 border border-surface-border rounded-xl px-3 py-2.5 
    focus-within:ring-2 focus-within:ring-accent/40 hover:border-accent/40 transition-all duration-200">
      {icon}
      <input
        className="w-full outline-none text-sm bg-transparent text-text-primary"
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
    <div className="flex items-center gap-2 border border-surface-border rounded-xl px-3 py-2.5 
    focus-within:ring-2 focus-within:ring-accent/40 transition">
      {icon}
      <select
        className="w-full outline-none text-sm bg-transparent text-text-primary"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Target Job Role</option>
        {JOB_ROLES.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>
    </div>
  );
}

/* PASSWORD */

function PasswordInput({ placeholder, value, show, onToggle, onChange }) {
  return (
    <div className="flex items-center gap-2 border border-surface-border rounded-xl px-3 py-2.5 
    focus-within:ring-2 focus-within:ring-accent/40 transition">
      <Lock size={16} />
      <input
        type={show ? "text" : "password"}
        className="w-full outline-none text-sm text-text-primary"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="button" onClick={onToggle}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

export default RegisterPage;