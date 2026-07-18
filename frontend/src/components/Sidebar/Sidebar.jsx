import "./Sidebar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const links = [
    ["Dashboard", "/dashboard"],
    ["Wallet", "/wallet"],
    ["Add Money", "/add-money"],
    ["Send Money", "/send-money"],
    ["Transaction History", "/transactions"],
    ["Budget Planner", "/budget-planner"],
    ["AI Analyzer", "/ai-analyzer"],
    ["Profile", "/profile"],
  ];

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <h2>Digital Wallet</h2>
      <ul>
        {links.map(([label, path]) => (
          <li key={path}>
            <NavLink to={path} className={({ isActive }) => isActive ? "sidebar-link active" : "sidebar-link"}>
              {label}
            </NavLink>
          </li>
        ))}
        <li><button className="sidebar-link logout-link" onClick={handleLogout}>Logout</button></li>
      </ul>
    </aside>
  );
}

export default Sidebar;
