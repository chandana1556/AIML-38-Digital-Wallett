import { useEffect, useState } from "react";
import walletService from "../../services/walletService";
import "./Wallet.css";


function Wallet() {

  const [balance, setBalance] = useState(null);
  const [walletDetails, setWalletDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  useEffect(() => {

    const fetchWallet = async () => {

      try {

        const [balanceData, detailsData] = await Promise.all([
          walletService.getBalance(),
          walletService.getWalletDetails(),
        ]);

        setBalance(balanceData);
        setWalletDetails(detailsData);

      } catch (err) {

        console.error(
          "Failed to fetch wallet data:",
          err
        );
        setError("Failed to load wallet data. Please refresh.");

      } finally {

        setLoading(false);

      }

    };


    fetchWallet();

  }, []);




  if (loading) {

    return (

      <main className="wallet-page">

        <h2>
          Loading wallet...
        </h2>

      </main>

    );

  }

  if (error) {
    return (
      <main className="wallet-page">
        <p style={{ color: "#dc2626", padding: "20px" }}>{error}</p>
      </main>
    );
  }




  return (

    <main className="wallet-page">



      <div className="wallet-header">


        <p className="wallet-label">
          MY WALLET
        </p>



        <h1>
          Wallet Balance
        </h1>



        <p className="wallet-description">
          Manage your digital money securely with AI-powered insights.
        </p>


      </div>




      <section className="wallet-balance-card">


        <p className="balance-title">
          Available Balance
        </p>



        <h2 className="wallet-amount">

          ₹{balance?.availableBalance?.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || "0.00"}

        </h2>



        <p className="wallet-number">

          {walletDetails?.maskedCardNumber
            ? `•••• ${walletDetails.maskedCardNumber.slice(-4)}`
            : "•••• ••••"}

        </p>

        <div className="wallet-stats">
          <div className="wallet-stat income">
            <span className="stat-label">Total Income</span>
            <span className="stat-value">₹{balance?.totalIncome?.toLocaleString("en-IN", { minimumFractionDigits: 2 }) || "0.00"}</span>
          </div>
          <div className="wallet-stat expense">
            <span className="stat-label">Total Expense</span>
            <span className="stat-value">₹{balance?.totalExpense?.toLocaleString("en-IN", { minimumFractionDigits: 2 }) || "0.00"}</span>
          </div>
        </div>

        {walletDetails?.walletStatus && (
          <p className="wallet-status">
            Status: <strong style={{ color: walletDetails.walletStatus === "ACTIVE" ? "#16a34a" : "#dc2626" }}>
              {walletDetails.walletStatus}
            </strong>
          </p>
        )}

      </section>




      <div className="wallet-grid">



        <div className="wallet-card">


          <h3>
            💳 Linked Cards
          </h3>


          <p>
            Manage your debit and credit cards.
          </p>


        </div>




        <div className="wallet-card">


          <h3>
            🏦 Bank Accounts
          </h3>


          <p>
            View connected bank accounts.
          </p>


        </div>




        <div className="wallet-card">


          <h3>
            🤖 AI Wallet Insights
          </h3>


          <p>
            Get smart recommendations based on spending.
          </p>


        </div>



      </div>



    </main>

  );

}


export default Wallet;