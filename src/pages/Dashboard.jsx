import { Link, Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">
      <h1>Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          marginBottom: "30px",
        }}
      >
        <Link to="profile">
          <button>Profile</button>
        </Link>

        <Link to="orders">
          <button>Orders</button>
        </Link>

        <Link to="settings">
          <button>Settings</button>
        </Link>
      </div>

      <Outlet />
    </div>
  );
}

export default Dashboard;