export const getTransactions = async () => {
  const res = await fetch("http://localhost:5000/transactions");
  return res.json();
};

export const addTransaction = async (transaction) => {
  const res = await fetch("http://localhost:5000/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(transaction)
  });
  return res.json();
};

// ✅ New function to test backend connection
export const pingBackend = async () => {
  try {
    const res = await fetch("http://localhost:5000/");
    if (res.ok) {
      return await res.text(); // return backend message
    } else {
      throw new Error("Backend not responding properly");
    }
  } catch (error) {
    throw new Error("Cannot connect to backend");
  }
};