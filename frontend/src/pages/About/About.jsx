import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1>About AI Smart Digital Wallet</h1>

        <p>
          AI Smart Digital Wallet is a modern financial management platform
          designed to help users manage money securely and intelligently.
        </p>

        <div className="about-grid">
          <div className="about-card">
            <h3>💳 Smart Payments</h3>
            <p>
              Send and receive money instantly with secure transactions.
            </p>
          </div>

          <div className="about-card">
            <h3>🤖 AI Expense Analysis</h3>
            <p>
              Automatically categorizes your expenses and provides insights.
            </p>
          </div>

          <div className="about-card">
            <h3>📊 Budget Planner</h3>
            <p>
              Set monthly budgets and receive alerts before overspending.
            </p>
          </div>

          <div className="about-card">
            <h3>🔒 Secure Wallet</h3>
            <p>
              Advanced authentication and encrypted transactions ensure safety.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;