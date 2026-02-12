import Sidebar from "../components/Sidebar";
import "../styles/admin.css";

export default function AdminDashboard() {
  return (
    <div className="admin">
      <Sidebar />

      <div className="dashboard">
        <h2>Admin Dashboard</h2>

        <div className="dashboard-cards">
          <div className="card">Users</div>
          <div className="card">Products</div>
          <div className="card">Orders</div>
        </div>
      </div>
    </div>
  );
}
