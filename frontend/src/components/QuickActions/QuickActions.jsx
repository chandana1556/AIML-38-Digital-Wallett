import "./QuickActions.css";
import { Link } from "react-router-dom";

function QuickActions() {
  const actions = [
    { title: "Add Money", path: "/add-money" },
    { title: "Send Money", path: "/send-money" },
    { title: "Transaction History", path: "/transactions" },
    { title: "AI Analyzer", path: "/ai-analyzer" },
  ];

  return (
    <section className="quick-container">
      <h2>Quick Actions</h2>
      <div className="action-grid">
        {actions.map((item) => <Link to={item.path} className="action-card" key={item.path}><h3>{item.title}</h3></Link>)}
      </div>
    </section>
  );
}

export default QuickActions;
