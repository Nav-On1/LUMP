import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { callGemini } from "../../services/gemini.js";
import { ArrowDown, Loader2, ArrowLeft, X, ExternalLink } from "lucide-react";

function Roadmap({ userProfile, onBack, onSkillRedirect }) {
  const [roadmapData, setRoadmapData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // New state for handling the clickable skills
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [skillDetails, setSkillDetails] = useState("");
  const [loadingSkill, setLoadingSkill] = useState(false);

  // 1. Fetch the main roadmap
  useEffect(() => {
    if (!userProfile) return;

    const fetchRoadmap = async () => {
      setLoading(true);
      setError(null);

      const prompt = `
        Act as an expert tech career advisor. Create a step-by-step learning roadmap for a ${userProfile.experienceLevel || "beginner"} targeting a ${userProfile.targetRole || "Software Engineering"} role.
        
        You MUST respond ONLY with a valid JSON array. Do not include markdown code blocks, backticks, or conversational text.
        
        Format exactly like this example:
        [
          {
            "id": 1,
            "title": "BASICS",
            "skills": ["Git", "Linux", "Networking"],
            "duration": "2 weeks"
          }
        ]
      `;

      try {
        const response = await callGemini(prompt);
        const cleanJsonString = response.replace(/```json/g, "").replace(/```/g, "").trim();
        setRoadmapData(JSON.parse(cleanJsonString));
      } catch (err) {
        console.error("Error parsing Gemini roadmap data:", err);
        setError("Failed to generate roadmap. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmap();
  }, [userProfile]);

  // 2. Handle clicking a specific skill
  const handleSkillClick = async (skill) => {
    setSelectedSkill(skill);
    setLoadingSkill(true);
    setSkillDetails(""); // Clear previous details

    try {
      // Ask Gemini to quickly explain this specific skill
      const response = await callGemini(
        `Briefly explain what ${skill} is in 2 short sentences, and provide 2 bullet points on why it is important for a ${userProfile?.targetRole || "developer"} to learn.`
      );
      setSkillDetails(response);
    } catch (err) {
      setSkillDetails("Failed to load skill details. But it's highly recommended for your path!");
    } finally {
      setLoadingSkill(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1020] text-white px-6 py-10 flex flex-col items-center relative">
      
      {/* Header section */}
      <div className="w-full max-w-4xl flex items-center mb-10">
        {onBack && (
          <button onClick={onBack} className="mr-4 p-2 hover:bg-white/10 rounded-full transition">
            <ArrowLeft size={24} />
          </button>
        )}
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
          Personalized Learning Path
        </h1>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-500 mb-4" />
          <p className="text-indigo-200 animate-pulse">Designing your custom roadmap...</p>
        </div>
      ) : error ? (
        <div className="text-red-400 bg-red-900/20 p-4 rounded-xl border border-red-500/30">
          {error}
        </div>
      ) : (
        <div className="w-full max-w-3xl flex flex-col items-center relative z-0">
          {roadmapData.map((layer, index) => (
            <div key={layer.id} className="w-full flex flex-col items-center">
              
              {/* Layer Box */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="w-full relative bg-[#1a2035] border-2 border-indigo-500/30 rounded-xl p-6 shadow-lg shadow-indigo-900/20"
              >
                <div className="text-center mb-6">
                  <h2 className="text-xl font-bold tracking-widest text-orange-400 uppercase">
                    {layer.title}
                  </h2>
                  {layer.duration && (
                    <p className="text-xs text-slate-400 mt-1">Est. Time: {layer.duration}</p>
                  )}
                </div>

                {/* Skills/Tools list - NOW CLICKABLE */}
                <div className="flex flex-wrap justify-center gap-4">
                  {layer.skills.map((skill, skillIdx) => (
                    <button 
                      key={skillIdx}
                      onClick={() => handleSkillClick(skill)}
                      className="group flex flex-col items-center justify-center bg-white/5 border border-indigo-500/30 rounded-lg px-6 py-4 hover:bg-indigo-500/20 hover:border-indigo-400 hover:-translate-y-1 transition-all duration-200 cursor-pointer shadow-md hover:shadow-indigo-500/20"
                    >
                      <span className="text-2xl mb-2 group-hover:scale-110 transition-transform">⚡</span>
                      <span className="text-sm font-semibold">{skill}</span>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Connecting line */}
              {index !== roadmapData.length - 1 && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 40, opacity: 1 }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="flex flex-col items-center justify-center my-2 text-indigo-400"
                >
                  <div className="w-1 h-8 bg-gradient-to-b from-indigo-500/50 to-cyan-500/50 rounded-full"></div>
                  <ArrowDown size={20} className="-mt-2" />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SKILL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
              className="bg-[#1a2035] border border-indigo-500/50 rounded-2xl p-6 w-full max-w-md shadow-2xl relative"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-indigo-500/20 rounded-lg text-indigo-400">⚡</div>
                <h3 className="text-2xl font-bold">{selectedSkill}</h3>
              </div>

              {/* Dynamic Skill Content */}
              <div className="min-h-[100px]">
                {loadingSkill ? (
                  <div className="flex items-center gap-3 text-indigo-300">
                    <Loader2 className="animate-spin" size={18} />
                    <span>Analyzing relevance to your career...</span>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-sm">
                    {/* Render the markdown response from Gemini simply. If you have react-markdown installed, use <ReactMarkdown>{skillDetails}</ReactMarkdown> here */}
                    <div className="whitespace-pre-wrap text-slate-300">
                      {skillDetails}
                    </div>
                  </div>
                )}
              </div>

              {/* Redirection Actions */}
              <div className="mt-6 pt-6 border-t border-white/10 flex gap-3">
                <button 
                  onClick={() => {
                    // Option A: If you pass a prop from the parent to handle routing (e.g., React Router)
                    if (onSkillRedirect) {
                      onSkillRedirect(selectedSkill);
                    } else {
                      // Option B: Fallback to an external search/redirect
                      window.open(`https://www.google.com/search?q=learn+${selectedSkill}+tutorial`, '_blank');
                    }
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Start Learning <ExternalLink size={16} />
                </button>
                
                <button 
                  onClick={() => setSelectedSkill(null)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Roadmap;