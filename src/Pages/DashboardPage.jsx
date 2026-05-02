import ActivityChart from "../components/Dashboard/ActivityChart.jsx";
import UsageCalendar from "../components/Dashboard/UsageCalendar.jsx";
import FocusTimer from "../components/Dashboard/FocusTimer.jsx";
import NoteHub from "../components/Notes/NoteHub.jsx";
import NewsFeedPage from "./NewsFeedPage.jsx";

function DashboardPage({ userProfile, setView }) {
  return (
    <div className="w-full 
      bg-slate-50 dark:bg-slate-900 
      p-6 space-y-6 transition-colors">

      {/* TOP ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Welcome Card */}
        <div className="lg:col-span-2 
          bg-white dark:bg-slate-800 
          rounded-2xl p-6 shadow">

          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold 
                text-slate-800 dark:text-slate-100">
                Welcome back, {userProfile?.username}!
              </h2>

              <p className="text-slate-600 dark:text-slate-300">
                {userProfile?.role}
              </p>

              <span className="inline-block mt-2 px-3 py-1 text-xs 
                bg-purple-100 dark:bg-purple-900 
                text-purple-700 dark:text-purple-300 
                rounded-full">
                {userProfile?.experienceLevel}{" "}
                {userProfile?.experienceYears
                  ? `(${userProfile.experienceYears}y)`
                  : ""}
              </span>
            </div>

            <button
              onClick={() => setView("edit-profile")}
              className="text-sm text-indigo-600 dark:text-indigo-400"
            >
              Edit Profile
            </button>
          </div>

          <div className="flex gap-10 mt-6 text-center">
            <Stat label="Projects" value="0" />
            <Stat label="Skills" value="2" />
            <Stat label="Ideas" value="0" />
          </div>
        </div>

        {/* Usage Limits */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow">
          <div className="flex justify-between mb-4">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">
              Usage Limits
            </h3>

            <span className="text-xs 
              bg-slate-100 dark:bg-slate-700 
              px-2 py-1 rounded">
              Free Plan
            </span>
          </div>

          <UsageBar label="Portfolios Generated" value={1} max={5} />
          <UsageBar label="Resumes Generated" value={1} max={5} />

          <button className="w-full mt-4 
            bg-orange-500 hover:bg-orange-600 
            text-white py-2 rounded-lg">
            Upgrade to Pro
          </button>
        </div>
      </div>

      {/* MIDDLE ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 
          bg-white dark:bg-slate-800 
          rounded-2xl p-6 shadow">
          <ActivityChart />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow">
          <UsageCalendar />
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow">
          <NoteHub />
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow">
          <NewsFeedPage />
        </div>
      </div>
    </div>
  );
}

/* ---- SMALL REUSABLE PARTS ---- */

function Stat({ label, value }) {
  return (
    <div>
      <div className="text-xl font-bold 
        text-slate-800 dark:text-slate-100">
        {value}
      </div>

      <div className="text-xs 
        text-slate-500 dark:text-slate-400">
        {label}
      </div>
    </div>
  );
}

function UsageBar({ label, value, max }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between text-sm mb-1 
        text-slate-700 dark:text-slate-300">
        <span>{label}</span>
        <span>{value}/{max}</span>
      </div>

      <div className="w-full 
        bg-slate-100 dark:bg-slate-700 
        rounded h-2">
        <div
          className="bg-purple-500 h-2 rounded"
          style={{ width: `${(value / max) * 100}%` }}
        />
      </div>
    </div>
  );
}

export default DashboardPage;