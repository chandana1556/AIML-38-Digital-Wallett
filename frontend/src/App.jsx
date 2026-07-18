import { Routes, Route, Outlet, Navigate } from "react-router-dom";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import Dashboard from "./pages/Dashboard/Dashboard";
import Wallet from "./pages/Wallet/Wallet";
import AddMoney from "./pages/AddMoney/AddMoney";
import SendMoney from "./pages/SendMoney/SendMoney";
import Transactions from "./pages/Transactions/Transactions";
import AIAnalyzer from "./pages/AIAnalyzer/AIAnalyzer";
import BudgetPlanner from "./pages/BudgetPlanner/BudgetPlanner";
import Profile from "./pages/Profile/Profile";

import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";

import { AuthProvider, useAuth } from "./context/AuthContext";

import "./App.css";



function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <div>Loading...</div>;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function WalletLayout() {

  return (

    <div className="wallet-layout">

      <Sidebar />


      <div className="wallet-main">

        <Topbar />


        <main className="page-container">

          <Outlet />

        </main>


      </div>


    </div>

  );

}



function App() {

  return (

    <AuthProvider>

      <Routes>


        {/* Public Pages */}

        <Route 
          path="/" 
          element={<Home />} 
        />


        <Route 
          path="/about" 
          element={<About />} 
        />


        <Route 
          path="/login" 
          element={<Login />} 
        />


        <Route 
          path="/register" 
          element={<Register />} 
        />




        {/* Wallet Application */}

        <Route element={<WalletLayout/>}>


          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/wallet" 
            element={
              <ProtectedRoute>
                <Wallet />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/add-money" 
            element={
              <ProtectedRoute>
                <AddMoney />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/send-money" 
            element={
              <ProtectedRoute>
                <SendMoney />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/transactions" 
            element={
              <ProtectedRoute>
                <Transactions />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/ai-analyzer" 
            element={
              <ProtectedRoute>
                <AIAnalyzer />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/budget-planner" 
            element={
              <ProtectedRoute>
                <BudgetPlanner />
              </ProtectedRoute>
            } 
          />


          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />


        </Route>



      </Routes>

    </AuthProvider>

  );

}


export default App;