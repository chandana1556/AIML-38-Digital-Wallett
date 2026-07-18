import { useState } from "react";
import "./TransactionCard.css";

function TransactionCard({ transactions = [] }) {
  const [searchTerm, setSearchTerm] = useState("");

  const formatCurrency = (amount, type) => {
    const formatted = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
    return type === "CREDIT" ? `+ ${formatted}` : `- ${formatted}`;
  };

  const filteredTransactions = transactions.filter((txn) => {
    const term = searchTerm.toLowerCase();
    return (
      txn.name?.toLowerCase().includes(term) ||
      txn.category?.toLowerCase().includes(term) ||
      txn.description?.toLowerCase().includes(term) ||
      txn.status?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="transaction-container-inner">
      <div className="transaction-header-row">
        <h2>📜 Recent Transactions</h2>
        <input
          className="search-box-small"
          placeholder="Search transactions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="transaction-card-inner">
        {filteredTransactions.length === 0 ? (
          <p className="no-transactions">No transactions found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Category</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((item, index) => (
                <tr key={item.id || index}>
                  <td>{item.date}</td>
                  <td>{item.name}</td>
                  <td>
                    <span className="category-badge">{item.category}</span>
                  </td>
                  <td className={item.type === "CREDIT" ? "success" : "failed"}>
                    {formatCurrency(item.amount, item.type)}
                  </td>
                  <td>
                    <span
                      className={`status-badge ${
                        item.status === "SUCCESS" ? "success" : "failed"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default TransactionCard;
