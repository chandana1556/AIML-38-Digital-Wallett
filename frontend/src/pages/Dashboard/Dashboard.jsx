import BalanceCard from "../../components/BalanceCard/BalanceCard";
import TransactionCard from "../../components/TransactionCard/TransactionCard";
import QuickActions from "../../components/QuickActions/QuickActions";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";
import walletService from "../../services/walletService";
import transactionService from "../../services/transactionService";

import "./Dashboard.css";


function Dashboard(){
    const { user } = useAuth();
    const [balance, setBalance] = useState(null);
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [balanceData, transactionsData] = await Promise.all([
                    walletService.getBalance(),
                    transactionService.getTransactions(0, 5)
                ]);
                setBalance(balanceData);
                setTransactions(transactionsData);
            } catch (error) {
                console.error("Error fetching dashboard data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return <div className="dashboard">Loading...</div>;
    }

    return(

        <div className="dashboard">


            <div className="dashboard-header">

                <h1>
                    Welcome Back, {user?.fullName || "User"} 👋
                </h1>


                <p>
                    Here is your wallet activity at a glance.
                </p>


            </div>




            <div className="dashboard-grid">


                <div className="dashboard-card balance">

                    <BalanceCard balance={balance} />

                </div>



                <div className="dashboard-card actions">

                    <QuickActions />

                </div>



                <div className="dashboard-card transactions">

                    <TransactionCard transactions={transactions} />

                </div>


            </div>



        </div>

    );

}


export default Dashboard;