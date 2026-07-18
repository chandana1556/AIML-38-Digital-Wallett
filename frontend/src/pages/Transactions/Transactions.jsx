import { useEffect, useState } from "react";
import transactionService from "../../services/transactionService";
import "./Transactions.css";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const pageSize = 20;

  const fetchTransactions = async (pageNum, searchVal = "") => {
    try {
      setLoading(true);
      let data;
      if (searchVal.trim()) {
        data = await transactionService.searchTransactions(searchVal, pageNum, pageSize);
      } else {
        data = await transactionService.getTransactions(pageNum, pageSize);
      }

      if (pageNum === 0) {
        setTransactions(data);
      } else {
        setTransactions((prev) => [...prev, ...data]);
      }
      setHasMore(data.length === pageSize);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setPage(0);
    fetchTransactions(0, searchTerm);
  }, [searchTerm]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchTransactions(nextPage, searchTerm);
  };

  const formatCurrency = (amount, type) => {
    const formatted = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
    return type === "CREDIT" ? `+ ${formatted}` : `- ${formatted}`;
  };

  return (
    <main className="transactions-page">
      <div className="transactions-header-section">
        <h1 className="transactions-title">Transaction History</h1>
        <input
          type="text"
          className="search-input"
          placeholder="Search by name, category, status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <section className="transactions-card">
        {loading && transactions.length === 0 ? (
          <p className="loading-text">Loading transactions...</p>
        ) : transactions.length === 0 ? (
          <p className="no-transactions">No transactions found.</p>
        ) : (
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Name / Description</th>
                <th>Category</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn, index) => (
                <tr key={txn.id || index}>
                  <td>
                    <div className="txn-name-desc">
                      <span className="txn-name">{txn.name}</span>
                      {txn.description && (
                        <span className="txn-desc">{txn.description}</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{txn.category}</span>
                  </td>
                  <td>{txn.date}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        txn.status === "SUCCESS" ? "success" : "failed"
                      }`}
                    >
                      {txn.status}
                    </span>
                  </td>
                  <td className={txn.type === "CREDIT" ? "amount-credit" : "amount-debit"}>
                    {formatCurrency(txn.amount, txn.type)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {hasMore && !loading && (
          <div className="load-more-container">
            <button className="load-more-btn" onClick={handleLoadMore}>
              Load More
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default Transactions;