const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const CONTRACT_ID = process.env.CONTRACT_ID || "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";
const SOURCE_ACCOUNT = process.env.SOROBAN_SOURCE_ACCOUNT || "mywallet";
const NETWORK = process.env.SOROBAN_NETWORK || "testnet";

app.get("/vote", (req, res) => {
  const type = req.query.type;

  if (!type) {
    return res.status(400).json({
      status: "error",
      errorType: "missing_vote_type",
      message: "No vote type was supplied."
    });
  }

  if (!CONTRACT_ID) {
    return res.status(400).json({
      status: "error",
      errorType: "invalid_contract_id",
      message: "The contract ID is missing."
    });
  }

  const method = type === "yes" ? "vote_yes" : "vote_no";

  console.log("👉 Incoming request:", type);

  const command = `soroban contract invoke --id ${CONTRACT_ID} --source-account ${SOURCE_ACCOUNT} --network ${NETWORK} -- ${method}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log("❌ Error:", error.message);

      if (error.code === "ENOENT") {
        return res.status(500).json({
          status: "error",
          errorType: "backend_unreachable",
          message: "Soroban CLI is not installed or not available in PATH."
        });
      }

      return res.status(500).json({
        status: "error",
        errorType: "contract_invocation_failed",
        message: stderr ? stderr.trim() : `The Stellar contract call failed on ${NETWORK}.`
      });
    }

    console.log("✅ TX OUTPUT:", stdout);

    res.json({
      status: "submitted",
      txHash: stdout?.trim() || "pending",
      message: "Transaction submitted to Stellar testnet."
    });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});