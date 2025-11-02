import React, { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import "./App.css";

const Investment = () => {
  const [sipAmount, setSipAmount] = useState("");
  const [months, setMonths] = useState(0);
  const [invested, setInvested] = useState(0);
  const [currentValue, setCurrentValue] = useState(0);
  const [data, setData] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // 🟢 Start SIP simulation
  const handleStart = () => {
    if (!sipAmount || isRunning) return;
    setIsRunning(true);

    intervalRef.current = setInterval(() => {
      setMonths((prev) => prev + 1);
      setInvested((prev) => prev + Number(sipAmount));
      setCurrentValue((prevValue) => {
        const newValue = prevValue + Number(sipAmount) + Number(sipAmount) * 0.01 + 1.5;
        setData((prevData) => [
          ...prevData,
          {
            month: `M${prevData.length + 1}`,
            invested: invested + Number(sipAmount),
            value: newValue,
          },
        ]);
        return newValue;
      });
    }, 2000); // every 2 seconds = 1 month
  };

  // ⏸ Stop SIP
  const handleStop = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  // 🧹 Cleanup
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="investment-container">
      <h2 className="investment-title">College SIP Investment</h2>
      <p className="investment-subtitle">
        Start a simple SIP from your savings and grow your money steadily 📈
      </p>

      {/* 💰 Input Section */}
      <div className="sip-controls">
        <input
          type="number"
          placeholder="Enter SIP amount"
          value={sipAmount}
          onChange={(e) => setSipAmount(e.target.value)}
          disabled={isRunning}
        />
        {!isRunning ? (
          <button onClick={handleStart}>Start SIP</button>
        ) : (
          <button
            onClick={handleStop}
            style={{
              background: "linear-gradient(90deg, #ff3b3b 0%, #ff7b7b 100%)",
            }}
          >
            Stop SIP
          </button>
        )}
      </div>

      {/* 📊 Stats Section */}
      <div className="sip-stats">
        <p>
          <strong>Months:</strong> {months}
        </p>
        <p>
          <strong>Invested:</strong> ₹{invested.toFixed(2)}
        </p>
        <p>
          <strong>Current Value:</strong> ₹{currentValue.toFixed(2)}
        </p>
      </div>

      {/* 📈 Graph */}
      <div className="sip-graph">
        <h3
          style={{
            textAlign: "center",
            color: "#00ffcc",
            marginBottom: "1rem",
          }}
        >
          SIP Growth Over Time
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1f1b2e",
                border: "1px solid #333",
                color: "#fff",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="invested"
              stroke="#8884d8"
              strokeWidth={3}
              dot={{ fill: "#8884d8", r: 5 }}
              name="Invested"
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00ffcc"
              strokeWidth={3}
              dot={{ fill: "#00ffcc", r: 5 }}
              activeDot={{ r: 8 }}
              isAnimationActive={true}
              name="Current Value"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Investment;

