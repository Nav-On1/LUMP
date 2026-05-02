import ActivityChart from "./ActivityChart.jsx";
import UsageCalendar from "./UsageCalendar.jsx";
import FocusTimer from "./FocusTimer.jsx";

function Dashboard({ userProfile, setCurrentView }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Section */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-bold text-slate-800 mb-4">
            Welcome back, {userProfile?.name}
          </h2>

          <p className="text-slate-600 mb-6">
            Track your productivity and stay focused.
          </p>

          <ActivityChart />
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <UsageCalendar />
        </div>
      </div>

      {/* Right Section */}
      <div className="space-y-6">
        <FocusTimer />

        <div className="bg-white rounded-2xl shadow p-6">
          <h3 className="font-bold text-slate-800 mb-2">
            Quick Actions
          </h3>

          <div className="flex flex-col gap-3">
            <button
              onClick={() => setCurrentView("news")}
              className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              View News
            </button>

            <button
              onClick={() => setCurrentView("edit-profile")}
              className="bg-slate-200 text-slate-800 py-2 rounded-lg hover:bg-slate-300 transition"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
