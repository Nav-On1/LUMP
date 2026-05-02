import { Github, Linkedin, Mail } from "lucide-react";

function PortfolioPage({ userProfile, onBack }) {
  const projects = [
    {
      title: "Expansive Tracker",
      description:
        "Financial tracking app built with .NET Core, SQL Server, and JWT authentication.",
      tech: ["ASP.NET Core", "Entity Framework", "SQL Server", "JWT"],
    },
    {
      title: "AI News Dashboard",
      description:
        "React + Gemini integration that generates curated AI-based content dynamically.",
      tech: ["React", "Tailwind", "Gemini API"],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* HERO */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Manohar Kumar</h1>
        <p className="text-lg max-w-xl mx-auto">
          .NET Developer building scalable backend systems and AI-powered web applications.
        </p>

        <div className="flex justify-center gap-6 mt-6">
          <a href="#" className="hover:scale-110 transition">
            <Github />
          </a>
          <a href="#" className="hover:scale-110 transition">
            <Linkedin />
          </a>
          <a href="#" className="hover:scale-110 transition">
            <Mail />
          </a>
        </div>
      </section>

      {/* SKILLS */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-2xl font-bold mb-8 text-center">Skills</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "ASP.NET Core",
            "C#",
            "SQL Server",
            "Entity Framework",
            "React",
            "Tailwind CSS",
            "JWT Authentication",
            "REST APIs",
            "Azure Fundamentals",
          ].map((skill, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-xl p-4 text-center border hover:shadow-lg transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-10 text-center">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="border rounded-2xl p-6 shadow hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-slate-100 py-16 text-center">
        <h2 className="text-2xl font-bold mb-6">Let’s Work Together</h2>
        <p className="mb-4">
          Interested in backend development, cloud solutions, or AI integration projects.
        </p>
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl hover:bg-indigo-700 transition">
          Contact Me
        </button>
      </section>

    </div>
  );
}

export default PortfolioPage;