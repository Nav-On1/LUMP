import { useEffect, useState } from "react";
import { ArrowLeft, Zap } from "lucide-react";
import { callGemini } from "../services/gemini.js";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function NewsFeedPage({ userProfile, onBack }) {
  const [news, setNews] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userProfile?.experienceLevel) return;

    setLoading(true);

    callGemini(
      `Give latest tech news and learning tips for a ${userProfile.experienceLevel}.
       Separate each major section using ---`
    ).then((response) => {
      setNews(response || "No news available.");
      setLoading(false);
    });
  }, [userProfile]);

  const sections = news.split("---").filter(Boolean);

  const colors = [
    "border-t-indigo-500",
    "border-t-emerald-500",
    "border-t-amber-500",
    "border-t-rose-500",
  ];

  return (
    <div className="min-h-screen 
      bg-gradient-to-br 
      from-slate-50 to-indigo-50 
      dark:from-slate-900 dark:to-slate-800 
      px-6 py-8 transition-colors">

      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 
          text-slate-600 dark:text-slate-300 
          hover:text-slate-900 dark:hover:text-white 
          mb-6 transition"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Header */}
      <div className="flex items-center gap-2 mb-8">
        <Zap className="text-indigo-600 dark:text-indigo-400" size={22} />
        <h2 className="text-2xl font-bold 
          text-slate-800 dark:text-slate-100">
          AI Curated News
        </h2>
      </div>

      {/* Loading */}
      {loading ? (
        <p className="text-slate-500 dark:text-slate-400 animate-pulse">
          Generating AI insights...
        </p>
      ) : (
        <div className="columns-1 md:columns-2 gap-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className={`break-inside-avoid 
                bg-white dark:bg-slate-800 
                rounded-2xl shadow-md border-t-4 
                ${colors[index % colors.length]} 
                p-6 mb-8 transition 
                hover:-translate-y-1 hover:shadow-xl`}
            >
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{

                  h1: ({ children }) => (
                    <h1 className="text-xl font-bold mb-4 
                      text-slate-800 dark:text-slate-100 
                      border-b border-slate-200 dark:border-slate-700 pb-2">
                      {children}
                    </h1>
                  ),

                  h2: ({ children }) => (
                    <h2 className="text-lg font-semibold mb-3 
                      text-slate-800 dark:text-slate-100">
                      {children}
                    </h2>
                  ),

                  h3: ({ children }) => (
                    <h3 className="text-md font-semibold mb-2 
                      text-slate-700 dark:text-slate-300">
                      {children}
                    </h3>
                  ),

                  p: ({ children }) => (
                    <p className="text-sm 
                      text-slate-600 dark:text-slate-300 
                      leading-relaxed mb-3">
                      {children}
                    </p>
                  ),

                  ul: ({ children }) => (
                    <ul className="list-disc pl-5 text-sm 
                      text-slate-600 dark:text-slate-300 
                      space-y-1 mb-3">
                      {children}
                    </ul>
                  ),

                  strong: ({ children }) => (
                    <span className="font-semibold 
                      text-slate-900 dark:text-white">
                      {children}
                    </span>
                  ),
                }}
              >
                {section}
              </ReactMarkdown>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NewsFeedPage;