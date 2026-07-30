const { exec } = require("child_process");

const CONTRACT_ID = process.env.CONTRACT_ID || "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";
const SOURCE_ACCOUNT = process.env.SOROBAN_SOURCE_ACCOUNT || "mywallet";
const NETWORK = process.env.SOROBAN_NETWORK || "testnet";

const vote = (type) => {
  if (!type) {
    console.log("❌ No vote type provided. Use yes or no.");
    return;
  }

  const method = type === "yes" ? "vote_yes" : "vote_no";
  const command = `soroban contract invoke --id ${CONTRACT_ID} --source-account ${SOURCE_ACCOUNT} --network ${NETWORK} -- ${method}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log("❌ Error:", error.message);
      if (stderr) {
        console.log("⚠️ stderr:", stderr.trim());
      }
      return;
    }

    console.log("✅ Result:", stdout?.trim() || "submitted");
  });
};

const type = process.argv[2];
vote(type);