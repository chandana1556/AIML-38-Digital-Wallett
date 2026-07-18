import { useState } from "react";
import "./AIAnalyzer.css";

const categories = ["Food & dining", "Shopping", "Travel", "Bills", "Entertainment"];

function AIAnalyzer() {
  const [expense, setExpense] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [insight, setInsight] = useState("Add an expense to receive a personalized spending suggestion.");

  const analyzeExpense = (event) => {
    event.preventDefault();

    if (!expense.trim() || !amount || !category) {
      setInsight("Please enter an expense, amount, and category to get an analysis.");
      return;
    }

    const percentage = Math.max(1, Math.round((Number(amount) / 12840) * 100));
    setInsight(`${expense} represents about ${percentage}% of this month's spending. Consider setting a limit for ${category.toLowerCase()} to keep your budget on track.`);
  };

  return (
    <main className="ai-analyzer-page">
      <section className="ai-analyzer-intro">
        <p className="ai-eyebrow">PERSONAL FINANCE COACH</p>
        <h1>AI spending insights <span aria-hidden="true">✦</span></h1>
        <p>Understand your expenses and make smarter choices with a quick, helpful analysis.</p>
      </section>

      <div className="ai-analyzer-grid">
        <form className="ai-expense-form" onSubmit={analyzeExpense}>
          <h2>Analyze an expense</h2>
          <p>Tell us about a recent purchase.</p>

          <label htmlFor="expense-name">
            Expense name
            <input id="expense-name" value={expense} onChange={(event) => setExpense(event.target.value)} placeholder="e.g. Weekend shopping" />
          </label>

          <label htmlFor="expense-amount">
            Amount
            <input id="expense-amount" type="number" min="1" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="₹ 0" />
          </label>

          <label htmlFor="expense-category">
            Category
            <select id="expense-category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="">Choose a category</option>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <button type="submit">Analyze expense <span aria-hidden="true">✦</span></button>
        </form>

        <aside className="ai-insight-card" aria-live="polite">
          <span className="ai-sparkle" aria-hidden="true">✦</span>
          <p className="ai-eyebrow">YOUR INSIGHT</p>
          <h2>A clearer money picture.</h2>
          <p>{insight}</p>
          <div className="ai-tip">
            <strong>Smart tip</strong>
            <p>Try moving 20% of your income to savings as soon as you get paid.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}

export default AIAnalyzer;