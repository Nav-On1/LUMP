import { useState } from "react";
import { callGemini } from "../../services/gemini";

import {
  FileText,
  Plus,
  Trash2,
  Download,
  Briefcase,
  GraduationCap
} from "lucide-react";

const generateSummary = async () => {
  const aiText = await callGemini(
    `Write a professional resume summary for ${userProfile?.role}`
  );
  setSummary(aiText);
};
<button
  onClick={generateSummary}
  className="mt-2 text-sm text-indigo-600 hover:underline"
>
  Generate with AI
</button>

function ResumeBuilder({ userProfile, projects = [] }) {
  const [summary, setSummary] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);

  const [expInput, setExpInput] = useState("");
  const [eduInput, setEduInput] = useState("");

  const addExperience = () => {
    if (!expInput.trim()) return;
    setExperience([...experience, expInput]);
    setExpInput("");
  };

  const addEducation = () => {
    if (!eduInput.trim()) return;
    setEducation([...education, eduInput]);
    setEduInput("");
  };

  const removeItem = (index, setter, list) => {
    setter(list.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex items-center gap-2 mb-4">
        <FileText className="text-indigo-600" size={18} />
        <h3 className="font-bold text-slate-800">
          Resume Builder
        </h3>
      </div>

      {/* Summary */}
      <div className="mb-6">
        <label className="block font-medium text-slate-700 mb-1">
          Professional Summary
        </label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2"
          rows={3}
        />
      </div>

      {/* Skills */}
      <div className="mb-6">
        <label className="block font-medium text-slate-700 mb-1">
          Skills (comma separated)
        </label>
        <input
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-2"
        />
      </div>

      {/* Experience */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase size={18} />
          <span className="font-medium">Experience</span>
        </div>

        <div className="flex gap-2 mb-2">
          <input
            value={expInput}
            onChange={(e) => setExpInput(e.target.value)}
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2"
            placeholder="e.g. Software Engineer at XYZ"
          />
          <button
            onClick={addExperience}
            className="bg-indigo-600 text-white px-3 rounded-lg"
          >
            <Plus size={18} />
          </button>
        </div>

        {experience.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-slate-100 rounded-lg px-4 py-2 mb-1"
          >
            <span>{item}</span>
            <button
              onClick={() =>
                removeItem(index, setExperience, experience)
              }
              className="text-red-500"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <GraduationCap size={18} />
          <span className="font-medium">Education</span>
        </div>

        <div className="flex gap-2 mb-2">
          <input
            value={eduInput}
            onChange={(e) => setEduInput(e.target.value)}
            className="flex-1 border border-slate-300 rounded-lg px-4 py-2"
            placeholder="e.g. B.Tech in Computer Science"
          />
          <button
            onClick={addEducation}
            className="bg-indigo-600 text-white px-3 rounded-lg"
          >
            <Plus size={18} />
          </button>
        </div>

        {education.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between bg-slate-100 rounded-lg px-4 py-2 mb-1"
          >
            <span>{item}</span>
            <button
              onClick={() =>
                removeItem(index, setEducation, education)
              }
              className="text-red-500"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Download */}
      <button className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
        <Download size={18} />
        Download Resume
      </button>
    </div>
  );
}

export default ResumeBuilder;
