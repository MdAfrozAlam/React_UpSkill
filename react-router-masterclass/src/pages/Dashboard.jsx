function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>

      <p>Welcome to your admin dashboard.</p>

      <div className="dashboard-cards">
        <div className="stat-card">
          <h3>Total Users</h3>
          <h2>120</h2>
        </div>

        <div className="stat-card">
          <h3>Active Users</h3>
          <h2>85</h2>
        </div>

        <div className="stat-card">
          <h3>Pending Users</h3>
          <h2>35</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;