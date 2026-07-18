import "./BalanceCard.css";

function BalanceCard({ balance }) {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount || 0);
  };

  return (
    <div className="balance-card">
      <div className="balance-header">
        <h3>Available Balance</h3>
      </div>

      <div className="balance-amount">
        {formatCurrency(balance?.availableBalance || 0)}
      </div>

      <div className="balance-info">
        <div className="info-box">
          <h4>Income</h4>
          <p className="income">{formatCurrency(balance?.totalIncome || 0)}</p>
        </div>

        <div className="info-box">
          <h4>Expense</h4>
          <p className="expense">{formatCurrency(balance?.totalExpense || 0)}</p>
        </div>
      </div>
    </div>
  );
}

export default BalanceCard;