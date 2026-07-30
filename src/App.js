import React, { useState } from "react";
import "./App.css";

const CONTRACT_ID = "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";

function App() {
  const [status, setStatus] = useState("Ready to cast your vote on Stellar Testnet.");
  const [loading, setLoading] = useState(false);
  const [lastTx, setLastTx] = useState("");

  const getFriendlyMessage = (payload) => {
    const errorType = payload?.errorType || "unknown";
    const message = payload?.message || payload?.error || "Unexpected error";

    switch (errorType) {
      case "missing_vote_type":
        return "⚠️ Please choose YES or NO before submitting.";
      case "contract_invocation_failed":
        return `⚠️ ${message}`;
      case "backend_unreachable":
        return "⚠️ The backend could not reach the Stellar node. Please try again.";
      case "invalid_contract_id":
        return "⚠️ The contract ID is invalid or missing from the request.";
      default:
        return `⚠️ ${message}`;
    }
  };

  const vote = async (type) => {
    if (!type) {
      setStatus(getFriendlyMessage({ errorType: "missing_vote_type", message: "No vote type was supplied." }));
      return;
    }

    setLoading(true);
    setStatus("⏳ Sending transaction to the Stellar testnet...");

    try {
      const res = await fetch(`/vote?type=${type}`);
      const payload = await res.json().catch(() => null);

      if (res.ok) {
        setLastTx(payload?.txHash || "pending");
        setStatus(`✅ Transaction submitted. Status: ${payload?.status || "submitted"}`);
      } else {
        setStatus(getFriendlyMessage(payload));
      }
    } catch (e) {
      console.log(e);
      setStatus(getFriendlyMessage({ errorType: "backend_unreachable", message: "Could not reach the backend." }));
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
        {lastTx && <p className="status">Tx status: {lastTx}</p>}
      </div>
    </div>
  );
}

export default App;