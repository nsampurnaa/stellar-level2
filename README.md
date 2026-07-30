# 🗳️ Stellar Live Poll dApp (Level 2)

## 📌 Description
A real-time polling dApp built on Stellar Testnet using Soroban smart contracts.

Users can:
- Vote YES or NO
- Trigger real blockchain transactions
- View transaction status updates

---

## 🚀 Features
- Smart contract deployed on Stellar Testnet
- Frontend → Backend → Contract interaction
- Real transaction execution via Soroban CLI
- Transaction status feedback (pending/success/failure)
- Three handled error types: missing vote type, contract invocation failure, and backend connectivity issues
- Premium UI (glassmorphism design)

---

## 🔗 Smart Contract

Contract ID:
CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5

---

## 🧾 Sample Transaction

https://stellar.expert/explorer/testnet/tx/21a8de617b6d8ac36ecf7e0990f91852f60edb43ab0d5e4b480d7c60ad037ede

---

## ⚙️ Setup Instructions

### 1. Clone repo
```bash
git clone https://github.com/YOUR_USERNAME/stellar-level2.git
cd stellar-level2
```

### 2. Install dependencies
```bash
npm install
```

### 3. Install Soroban CLI
If you want real testnet transactions, install the Soroban CLI and make sure it is available in your PATH.

### 4. Configure your wallet
Set the contract ID and source account before running the backend:
```bash
set CONTRACT_ID=CCHFUAGJAGKXKNTEKAPLBZPSMYZ6ONU3P4LGJ3JX7RTNCCJOMKMPYAR5
set SOROBAN_SOURCE_ACCOUNT=your_testnet_account
set SOROBAN_NETWORK=testnet
```

### 5. Run the app
```bash
npm run server
npm start
```

Then open the frontend and click YES or NO to trigger the contract call.