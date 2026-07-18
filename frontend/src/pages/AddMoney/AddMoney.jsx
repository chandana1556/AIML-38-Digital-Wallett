import { useState } from "react";
import transactionService from "../../services/transactionService";
import "./AddMoney.css";

function AddMoney() {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [paymentDetails, setPaymentDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Client-side validation
    if (!amount || parseFloat(amount) < 10) {
      setError("Amount must be at least ₹10.");
      return;
    }
    if (parseFloat(amount) > 100000) {
      setError("Maximum amount per transaction is ₹1,00,000.");
      return;
    }
    if (!paymentDetails.trim()) {
      setError("Please enter your payment details.");
      return;
    }

    setLoading(true);
    try {
      const response = await transactionService.addMoney({
        amount: parseFloat(amount),
        paymentMethod: paymentMethod,  // UPI | CARD | BANK (matches backend enum)
        paymentDetails: paymentDetails.trim(),
      });

      setSuccess(
        `✅ ₹${parseFloat(amount).toLocaleString("en-IN")} added successfully! Reference: ${response.id}`
      );
      setAmount("");
      setPaymentDetails("");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.amount ||
        err.response?.data?.errors?.paymentMethod ||
        err.response?.data?.errors?.paymentDetails ||
        "Failed to add money. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholder = () => {
    if (paymentMethod === "UPI") return "Enter UPI ID (e.g. name@upi)";
    if (paymentMethod === "CARD") return "Enter card number (last 4 digits)";
    return "Enter bank account number";
  };

  return (
    <main className="send-container">
      <h1>Add Money</h1>
      <form className="send-card" onSubmit={handleSubmit} noValidate>

        {error && (
          <div className="form-message error-message">
            ⚠️ {error}
          </div>
        )}
        {success && (
          <div className="form-message success-message">
            {success}
          </div>
        )}

        <label htmlFor="add-amount">Amount (₹)</label>
        <input
          id="add-amount"
          type="number"
          min="10"
          max="100000"
          step="1"
          placeholder="Minimum ₹10"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          disabled={loading}
        />

        <label htmlFor="add-method">Payment Method</label>
        <select
          id="add-method"
          value={paymentMethod}
          onChange={(e) => {
            setPaymentMethod(e.target.value);
            setPaymentDetails("");
          }}
          disabled={loading}
        >
          <option value="UPI">UPI</option>
          <option value="CARD">Debit / Credit Card</option>
          <option value="BANK">Bank Account</option>
        </select>

        <label htmlFor="add-details">
          {paymentMethod === "UPI" && "UPI ID"}
          {paymentMethod === "CARD" && "Card Number"}
          {paymentMethod === "BANK" && "Bank Account Number"}
        </label>
        <input
          id="add-details"
          type="text"
          placeholder={getPlaceholder()}
          value={paymentDetails}
          onChange={(e) => setPaymentDetails(e.target.value)}
          required
          disabled={loading}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Add Money"}
        </button>

      </form>
    </main>
  );
}

export default AddMoney;
