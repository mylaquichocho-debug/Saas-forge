import { useAuth } from '../context/AuthContext';
export default function DashboardPage() {
    const { user } = useAuth();
    return (<div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>Welcome, {user?.name || user?.email}!</h1>
        <p>Your SaaS Forge dashboard is ready.</p>
      </div>

      <div className="dashboard-cards">
        <div className="card">
          <h3>Active Projects</h3>
          <p className="card-stat">0</p>
          <p className="card-desc">Projects you're currently working on</p>
        </div>

        <div className="card">
          <h3>Team Members</h3>
          <p className="card-stat">—</p>
          <p className="card-desc">Members in your workspace</p>
        </div>

        <div className="card">
          <h3>Recent Activity</h3>
          <p className="card-stat">—</p>
          <p className="card-desc">Your latest actions and updates</p>
        </div>
      </div>
    </div>);
}
//# sourceMappingURL=DashboardPage.js.map