import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors()); // ✅ This allows frontend requests from another port
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Backend is running! Use /transactions to see data.");
});

let transactions = [
  { id: 1, description: "Coffee", amount: 4.5, category: "Food" },
  { id: 2, description: "Groceries", amount: 76.2, category: "Food" }
];

app.get("/transactions", (req, res) => res.json(transactions));

app.post("/transactions", (req, res) => {
  const newTx = { id: transactions.length + 1, ...req.body };
  transactions.push(newTx);
  res.json(newTx);
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
