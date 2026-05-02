function ActivityChart() {
  return (
    <div className="w-full h-64 flex items-center justify-center">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 300 150"
        preserveAspectRatio="none"
      >
        <polyline
          fill="none"
          stroke="#6366f1"
          strokeWidth="3"
          points="0,120 30,100 60,110 90,80 120,90 150,60 180,70 210,40 240,50 270,20 300,30"
        />

        {/* X-axis */}
        <line x1="0" y1="140" x2="300" y2="140" stroke="#cbd5e1" />

        {/* Y-axis */}
        <line x1="0" y1="0" x2="0" y2="140" stroke="#cbd5e1" />
      </svg>
    </div>
  );
}

export default ActivityChart;
