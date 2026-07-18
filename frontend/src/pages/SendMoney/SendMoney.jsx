import { useState } from "react";
import transactionService from "../../services/transactionService";
import "./SendMoney.css";

function SendMoney() {
  const [receiverName, setReceiverName] = useState("");
  const [receiverUpiId, setReceiverUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("TRANSFER");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // Client-side validation
    if (!receiverName.trim() || receiverName.trim().length < 2) {
      setError("Receiver name must be at least 2 characters.");
      return;
    }
    if (!receiverUpiId.trim()) {
      setError("Please enter a UPI ID or account number.");
      return;
    }
    if (!amount || parseFloat(amount) < 1) {
      setError("Amount must be at least ₹1.");
      return;
    }

    // Determine if input is UPI ID or account number (digits only = account number)
    const isAccountNumber = /^[0-9]{9,18}$/.test(receiverUpiId.trim());
    const payload = {
      receiverName: receiverName.trim(),
      amount: parseFloat(amount),
      category: category,
      note: note.trim() || undefined,
    };

    if (isAccountNumber) {
      payload.receiverAccountNumber = receiverUpiId.trim();
    } else {
      payload.receiverUpiId = receiverUpiId.trim();
    }

    setLoading(true);
    try {
      const response = await transactionService.sendMoney(payload);

      setSuccess(
        `✅ ₹${parseFloat(amount).toLocaleString("en-IN")} sent to ${receiverName} successfully! Reference: ${response.id}`
      );
      setReceiverName("");
      setReceiverUpiId("");
      setAmount("");
      setCategory("TRANSFER");
      setNote("");
    } catch (err) {
      const backendErrors = err.response?.data?.errors;
      if (backendErrors) {
        const firstError = Object.values(backendErrors)[0];
        setError(firstError);
      } else {
        const msg =
          err.response?.data?.message ||
          "Failed to send money. Please try again.";
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="send-container">
      <h1>💸 Send Money</h1>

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

        <label htmlFor="receiver-name">Receiver Name</label>
        <input
          id="receiver-name"
          type="text"
          placeholder="Enter receiver's full name"
          value={receiverName}
          onChange={(e) => setReceiverName(e.target.value)}
          required
          disabled={loading}
        />

        <label htmlFor="receiver-upi">UPI ID / Account Number</label>
        <input
          id="receiver-upi"
          type="text"
          placeholder="Enter UPI ID (e.g. name@upi) or Account Number"
          value={receiverUpiId}
          onChange={(e) => setReceiverUpiId(e.target.value)}
          required
          disabled={loading}
        />

        <label htmlFor="send-amount">Amount (₹)</label>
        <input
          id="send-amount"
          type="number"
          min="1"
          step="1"
          placeholder="₹ Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          disabled={loading}
        />

        <label htmlFor="send-category">Category</label>
        <select
          id="send-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          disabled={loading}
        >
          <option value="TRANSFER">Transfer</option>
          <option value="FOOD">Food</option>
          <option value="SHOPPING">Shopping</option>
          <option value="TRAVEL">Travel</option>
          <option value="BILLS">Bills</option>
          <option value="ENTERTAINMENT">Entertainment</option>
          <option value="HEALTH">Health</option>
          <option value="EDUCATION">Education</option>
          <option value="OTHER">Other</option>
        </select>

        <label htmlFor="send-note">Note (Optional)</label>
        <textarea
          id="send-note"
          placeholder="Add a transaction note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          disabled={loading}
          maxLength={200}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Money"}
        </button>

      </form>
    </div>
  );
}

export default SendMoney;