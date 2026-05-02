import { useState } from "react";
import TopNav from "./components/Layout/TopNav.jsx";

/* Pages */
import LandingPage from "./Pages/LandingPage.jsx";
import AuthPage from "./Pages/AuthPage.jsx";
import RegisterPage from "./Pages/RegisterPage.jsx";
import DashboardPage from "./Pages/DashboardPage.jsx";
import NewsFeedPage from "./Pages/NewsFeedPage.jsx";
import ProfileEditPage from "./Pages/ProfileEditPage.jsx";
import SearchComponey from "./Pages/CompanySearch.jsx";

/* Feature Pages */
import ProjectsPage from "./components/Projects/ProjectManager.jsx";
import ResumePage from "./components/Resume/ResumeBuilder.jsx";
import PortfolioPage from "./Pages/PortfolioPage.jsx";
import NotesPage from "./components/Notes/NoteHub.jsx";
import RoadmapPage from "./components/Roadmap/Roadmap.jsx";

function App() {
  const [currentView, setCurrentView] = useState("landing");
  const [userProfile, setUserProfile] = useState(null);

  const [projects, setProjects] = useState([]);
  const [notes, setNotes] = useState([]);

  const addProject = (project) =>
    setProjects((prev) => [...prev, project]);

  const deleteProject = (id) =>
    setProjects((prev) => prev.filter((p) => p.id !== id));

  const addNote = (note) =>
    setNotes((prev) => [...prev, note]);

  const deleteNote = (id) =>
    setNotes((prev) => prev.filter((n) => n.id !== id));

  /* ---- PAGE RENDERER ---- */
  function renderPage() {
    switch (currentView) {
      case "landing":
        return <LandingPage onNavigate={setCurrentView} />;

      case "login":
        return (
          <AuthPage
            onNavigate={setCurrentView}
            onAuthSuccess={(profile) => {
              setUserProfile(profile);
              setCurrentView("dashboard");
            }}
          />
        );

      case "register":
        return (
          <RegisterPage
            onNavigate={setCurrentView}
            onRegister={(profile) => {
              setUserProfile(profile);
              setCurrentView("dashboard");
            }}
          />
        );

     case "edit-profile":
  return (
    <ProfileEditPage
      onNavigate={setCurrentView}
      onSave={(updated) => {
        setUserProfile(profile);
       setCurrentView("dashboard");
      }}
      onCancel={() => setCurrentView("dashboard")}
    />
  );

      case "news":
        return <NewsFeedPage userProfile={userProfile} />;

      case "projects":
        return (
          <ProjectsPage
            projects={projects}
            onAddProject={addProject}
            onDeleteProject={deleteProject}
            userProfile={userProfile}
          />
        );

      case "resume":
        return (
          <ResumePage
            userProfile={userProfile}
            projects={projects}
          />
        );

      case "portfolio":
        return (
          <PortfolioPage
            userProfile={userProfile}
            projects={projects}
          />
        );

      case "notes":
        return (
          <NotesPage
            notes={notes}
            onAddNote={addNote}
            onDeleteNote={deleteNote}
          />
        );

      case "roadmap":
        return <RoadmapPage userProfile={userProfile} />;

        case "Csearch":
        return (
          <SearchComponey
            userProfile={userProfile} 
           
          />
        );


      case "dashboard":
      default:
        return (
          <DashboardPage
            userProfile={userProfile}
            setView={setCurrentView}
          />
        );
    }
  }

return (
<div className="min-h-screen 
  bg-slate-50 dark:bg-slate-900 
  text-slate-900 dark:text-slate-100">

    {userProfile && (
      <div className="fixed top-0 left-0 w-full z-50 bg-white shadow">
        <TopNav
          userProfile={userProfile}
          setCurrentView={setCurrentView}
          onEditProfile={() => setCurrentView("edit-profile")}
          onLogout={() => {
            setUserProfile(null);
            setCurrentView("landing");
          }}
        />
      </div>
    )}

    <div
  className={
    !["landing", "login", "register"].includes(currentView)
      ? "pt-20"
      : ""
  }
>
      {renderPage()}
    </div>
  </div>
);
}

export default App;
