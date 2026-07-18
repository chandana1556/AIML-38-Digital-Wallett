import "./WhyChoose.css";

function WhyChoose() {
  return (
    <section className="whychoose">

      <h2>Why Choose Our Digital Wallet?</h2>

      <div className="choose-container">

        <div className="choose-card">
          <h3>🔒 Secure Transactions</h3>
          <p>
            Your money is protected using advanced security technologies.
          </p>
        </div>

        <div className="choose-card">
          <h3>⚡ Fast Money Transfer</h3>
          <p>
            Send and receive money instantly anytime.
          </p>
        </div>

        <div className="choose-card">
          <h3>🤖 AI Expense Analysis</h3>
          <p>
            AI analyzes your spending and provides smart suggestions.
          </p>
        </div>

        <div className="choose-card">
          <h3>📱 Easy to Use</h3>
          <p>
            Clean interface designed for everyone.
          </p>
        </div>

      </div>

    </section>
  );
}

export default WhyChoose;