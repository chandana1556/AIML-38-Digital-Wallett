import "./Topbar.css";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const { user } = useAuth();

  return (
    <header className="topbar">

      <div className="topbar-left">
        <h2>Dashboard</h2>
      </div>

      <div className="topbar-right">

        <input
          type="text"
          placeholder="Search..."
          className="search-box"
        />

        <button className="notification-btn">
          🔔
        </button>

        <div className="profile">
          
          <span>{user?.fullName || "User"}</span>
        </div>

      </div>

    </header>
  );
}

export default Topbar;