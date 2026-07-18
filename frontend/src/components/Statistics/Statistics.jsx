import "./Statistics.css";

function Statistics() {
  return (
    <section className="statistics-section">

      <div className="statistics-heading">
        <h2>Our Achievements</h2>
        <p>
          Trusted by thousands of users to manage their finances securely and
          intelligently.
        </p>
      </div>

      <div className="statistics-container">

        <div className="stat-card">
          <h3>50K+</h3>
          <p>Active Users</p>
        </div>

        <div className="stat-card">
          <h3>₹100Cr+</h3>
          <p>Transactions Processed</p>
        </div>

        <div className="stat-card">
          <h3>99.99%</h3>
          <p>Secure Payments</p>
        </div>

        <div className="stat-card">
          <h3>24/7</h3>
          <p>AI Financial Assistant</p>
        </div>

      </div>

    </section>
  );
}

export default Statistics;