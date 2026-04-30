import React, { useState } from "react";
import "./App.css";

const CONTRACT_ID = "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";

function App() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const vote = async (type) => {
    if (!type) {
      setStatus("❌ Invalid vote");
      return;
    }

    setLoading(true);
    setStatus("⏳ Sending transaction...");

    try {
      const res = await fetch(`/vote?type=${type}`);
      const text = await res.text();

      if (res.ok) {
        setStatus("✅ Transaction submitted! Check terminal 🔥");
      } else {
        setStatus(text);
      }

    } catch (e) {
      console.log(e);
      setStatus("❌ Backend not reachable");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <div className="glow"></div>

      <div className="card">
        <h1>🗳️ Live Poll</h1>
        <p className="subtitle">Vote on-chain using Stellar</p>

        <div className="contract-box">
          <span>Contract:</span>
          <p>
            {CONTRACT_ID.slice(0, 10)}...
            {CONTRACT_ID.slice(-6)}
          </p>
        </div>

        <div className="buttons">
          <button className="btn yes" onClick={() => vote("yes")}>
            👍 YES
          </button>

          <button className="btn no" onClick={() => vote("no")}>
            👎 NO
          </button>
        </div>

        {loading && <div className="loader"></div>}

        <p className="status">{status}</p>
      </div>
    </div>
  );
}

export default App;