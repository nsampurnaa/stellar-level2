const { exec } = require("child_process");

const CONTRACT_ID = "CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5";

const vote = (type) => {
  const method = type === "yes" ? "vote_yes" : "vote_no";

  const command = `soroban contract invoke --id ${CONTRACT_ID} --source-account mywallet --network testnet -- ${method}`;

  exec(command, (error, stdout, stderr) => {
    if (error) {
      console.log("❌ Error:", error.message);
      return;
    }
    if (stderr) {
      console.log("⚠️ stderr:", stderr);
      return;
    }
    console.log("✅ Result:", stdout);
  });
};

const type = process.argv[2];
vote(type);