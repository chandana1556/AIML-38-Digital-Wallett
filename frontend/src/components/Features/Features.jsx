import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>Our Features</h2>

      <div className="feature-container">

        <div className="feature-card">
          <h3>💰 Smart Wallet</h3>
          <p>Manage your wallet balance securely.</p>
        </div>

        <div className="feature-card">
          <h3>📊 Expense Tracking</h3>
          <p>Track your daily and monthly expenses.</p>
        </div>

        <div className="feature-card">
          <h3>🤖 AI Suggestions</h3>
          <p>Receive AI-powered financial insights.</p>
        </div>

        <div className="feature-card">
          <h3>🔒 Secure Payments</h3>
          <p>Fast and secure money transfers.</p>
        </div>

      </div>

    </section>
  );
}

export default Features;