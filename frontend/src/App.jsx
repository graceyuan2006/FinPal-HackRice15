import { useState, useEffect } from "react";
import { getTransactions, addTransaction, pingBackend } from "./api";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function SavingsPet() {
  const [savings, setSavings] = useState(() => {
    const saved = localStorage.getItem("savings");
    return saved ? Number(saved) : 0;
  });

  const [petMood, setPetMood] = useState("😐");
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    localStorage.setItem("savings", savings);

    if (savings >= 1000) setPetMood("😄");
    else if (savings >= 500) setPetMood("🙂");
    else if (savings >= 100) setPetMood("😕");
    else setPetMood("😢");

    if (savings === 100 || savings === 500 || savings === 1000) {
      setShowReward(true);
      const timer = setTimeout(() => setShowReward(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [savings]);

  const petVariants = {
    initial: { y: 0 },
    animate: { y: [-10, 10, -5, 5, 0] },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-100 to-blue-100 flex flex-col items-center justify-center p-4 font-poppins">
      <h1 className="text-4xl font-bold mb-6 text-purple-700">💰 Savings Tracker & Pet</h1>
<div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-6 relative">
          <p className="text-2xl mb-2 text-purple-600 font-semibold">Your Pet:</p>

          <AnimatePresence>
            {showReward && (
              <motion.div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 text-3xl"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1.5 }}
                exit={{ opacity: 0, scale: 0 }}
              >
                🎉 Milestone! 🎉
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            key={petMood}
            variants={petVariants}
            initial="initial"
            animate="animate"
            className="text-6xl"
          >
            {petMood}
          </motion.div>
        </div>

        <div className="mb-6">
          <label className="block text-lg font-medium mb-2 text-purple-500">Add Savings</label>
          <input
            type="number"
            value={savings}
            onChange={(e) => setSavings(Number(e.target.value))}
            className="w-full p-3 rounded-xl border border-pink-300 focus:outline-none focus:ring-2 focus:ring-purple-300 bg-pink-50 text-purple-700 placeholder-purple-400"
            placeholder="Enter amount"
          />
        </div>

        <div className="text-center">
          <p className="text-purple-600 font-semibold text-lg">
            Total Savings: <span className="font-bold text-pink-500">${savings}</span>
          </p>
        </div>

<button
          onClick={() => setSavings(0)}
          className="mt-6 w-full bg-pink-300 text-white py-3 rounded-xl hover:bg-pink-400 transition-colors shadow-md font-semibold"
        >
          Reset Savings
        </button>
      </div>
    </div>
  );
}

function App() {
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [backendStatus, setBackendStatus] = useState(null);

  useEffect(() => {
    getTransactions().then(setTransactions);
  }, []);

  const handleAdd = async () => {
    if (!description || !amount) return;
    const newTx = await addTransaction({
      description,
      amount: parseFloat(amount),
      category: "Uncategorized",
    });
    setTransactions([...transactions, newTx]);
    setDescription("");
    setAmount("");
  };

  const handleTestBackend = async () => {
    setBackendStatus("checking...");
    try {
      const message = await pingBackend();
      setBackendStatus(`✅ Connected: ${message}`);
    } catch (err) {
      setBackendStatus("❌ Cannot connect to backend");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <h1 className="text-5xl font-bold text-gray-800 text-center mt-8">
          Financial Planner
        </h1>

        {/* Backend Test */}
        <div className="flex flex-col items-center">
          <button
            onClick={handleTestBackend}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-md transition mb-2"
          >
            Test Backend
          </button>
          {backendStatus && (
            <p className="text-gray-700 text-sm">{backendStatus}</p>
          )}
        </div>

        {/* Personal Budget Tracker */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Personal Budget
          </h2>
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border rounded-md p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="border rounded-md p-2 w-28 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleAdd}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition"
            >
              Add
            </button>
          </div>

          <ul className="space-y-2">
            {transactions.map((tx) => (
              <li
                key={tx.id}
                className="border p-3 rounded-md flex justify-between bg-gray-50 hover:bg-gray-100 transition"
              >
                <span className="font-medium text-gray-700">{tx.description}</span>
                <span className="text-gray-800 font-semibold">${tx.amount}</span>
                <span className="italic text-gray-500">{tx.category}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Group Budget Section */}
        <div className="bg-white shadow-lg rounded-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Group Budget
          </h2>
          <p className="text-gray-600 mb-4">
            Collaborate with friends or roommates on shared goals!
          </p>
          {/* Placeholder table */}
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-200">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-200 p-2 text-left">Name</th>
                  <th className="border border-gray-200 p-2 text-left">Contribution</th>
                  <th className="border border-gray-200 p-2 text-left">Goal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 p-2">Alice</td>
                  <td className="border border-gray-200 p-2">$50</td>
                  <td className="border border-gray-200 p-2">Trip</td>
                </tr>
                <tr className="bg-gray-50">
                  <td className="border border-gray-200 p-2">Bob</td>
                  <td className="border border-gray-200 p-2">$30</td>
                  <td className="border border-gray-200 p-2">Trip</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            AI Budget Recommendations
          </h2>
          <p className="text-gray-600">
            Based on your spending, the AI will suggest personalized budgeting strategies here.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
