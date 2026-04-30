const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");

const app = express();
const PORT = 5000;

app.use(cors());

const CONTRACT_ID = "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";

app.get("/vote", (req, res) => {
  const type = req.query.type;

  if (!type) {
    return res.status(400).send("❌ Invalid vote");
  }

  const method = type === "yes" ? "vote_yes" : "vote_no";

  console.log("👉 Incoming request:", type);

  const command = `soroban contract invoke --id ${CONTRACT_ID} --source-account mywallet --network testnet -- ${method}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log("❌ Error:", error.message);
      return res.status(500).send("❌ Transaction failed");
    }

    console.log("✅ TX OUTPUT:", stdout);

    res.send("✅ Transaction submitted");
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://127.0.0.1:${PORT}`);
});