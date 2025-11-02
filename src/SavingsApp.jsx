import React, { useState } from "react";
import "./App.css";

export default function SavingsApp() {
  const [savedPool, setSavedPool] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [roundTo, setRoundTo] = useState(5);

  const makePayment = () => {
    const input = document.getElementById("payment");
    const amount = parseFloat(input.value);
    if (isNaN(amount) || amount <= 0) return;

    const rounded = Math.ceil((amount + 0.01) / roundTo) * roundTo;
    const saved = rounded - amount;

    setSavedPool((prev) => prev + saved);
    setTransactions((prev) => [...prev, { amount, rounded, saved }]);
    input.value = "";
  };

  const addGoal = () => {
    const name = document.getElementById("goalName").value;
    const target = parseFloat(document.getElementById("goalAmount").value);
    if (!name || isNaN(target) || target <= 0) return;

    setGoals((prev) => [...prev, { name, target, progress: 0 }]);
    document.getElementById("goalName").value = "";
    document.getElementById("goalAmount").value = "";
  };

  const allocateToGoal = (index, value) => {
    const alloc = parseFloat(value);
    if (isNaN(alloc) || alloc <= 0 || alloc > savedPool) return;

    const newGoals = [...goals];
    newGoals[index].progress += alloc;
    setGoals(newGoals);
    setSavedPool((prev) => prev - alloc);

    if (newGoals[index].progress >= newGoals[index].target) {
      showCongratsPopup(newGoals[index].name);
      setTimeout(() => {
        setGoals((prev) => prev.filter((_, i) => i !== index));
      }, 2500);
    }
  };

  const cancelGoal = (index) => {
    setGoals((prev) => prev.filter((_, i) => i !== index));
  };

  const showCongratsPopup = (goalName) => {
    const popup = document.createElement("div");
    popup.className = "congrats-popup";
    popup.innerHTML = `<h2>🎉 Congratulations! You reached your goal: ${goalName}</h2>`;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 2500);
  };

  return (
    <div className="savings-app">
      <h2>Smart Round-Off Savings</h2>

      <div className="round-options">
        <label>Round up to: </label>
        <select
          value={roundTo}
          onChange={(e) => setRoundTo(parseInt(e.target.value))}
        >
          <option value={5}>₹5</option>
          <option value={10}>₹10</option>
          <option value={50}>₹50</option>
          <option value={100}>₹100</option>
        </select>
      </div>

      <div className="payment-section">
        <input id="payment" type="number" placeholder="Enter payment amount" />
        <button onClick={makePayment}>Make Payment</button>
      </div>

      <h3>Total Saved: ₹{savedPool.toFixed(2)}</h3>

      <div className="goal-section">
        <input id="goalName" placeholder="Goal name" />
        <input id="goalAmount" type="number" placeholder="Goal target" />
        <button onClick={addGoal}>Add Goal</button>
      </div>

      <div className="goals-container">
        {goals.map((goal, idx) => (
          <div key={idx} className="goal">
            <p>
              {goal.name}: ₹{goal.progress.toFixed(2)} / ₹{goal.target}
            </p>
            <input
              type="number"
              placeholder="Allocate from pool"
              onBlur={(e) => allocateToGoal(idx, e.target.value)}
            />
            <div className="progress-container">
              <div
                className="progress-bar"
                style={{
                  width: `${Math.min(
                    (goal.progress / goal.target) * 100,
                    100
                  )}%`,
                }}
              ></div>
            </div>
            <button className="cancel-btn" onClick={() => cancelGoal(idx)}>
              ✖ Cancel Goal
            </button>
          </div>
        ))}
      </div>

      <h3>Transactions</h3>
      <ul className="transactions-list">
        {transactions.map((tx, i) => (
          <li key={i}>
            Paid ₹{tx.amount.toFixed(2)}, Rounded ₹{tx.rounded.toFixed(2)}, Saved ₹
            {tx.saved.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}
