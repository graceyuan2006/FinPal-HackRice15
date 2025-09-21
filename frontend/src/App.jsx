import { useState, useEffect } from "react";
import { getTransactions, addTransaction, pingBackend } from "./api";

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
