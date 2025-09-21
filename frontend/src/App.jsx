import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

// --- Progress Bar ---
function Progress({ value }) {
  const safeValue = Math.min(Math.max(value, 0), 100);
  return (
    <div className="w-full bg-blue-900 rounded-full h-3 overflow-hidden">
      <div
        className="bg-cyan-400 h-full transition-all duration-500"
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
}

// --- Avatar Display ---
function Avatar({ animal, xp, level, color, name }) {
  const size = 50 + level * 5;
  const emoji = { dolphin: "🐬", whale: "🐋", diver: "🤿" }[animal] || "🐢";
  return (
    <div className="flex flex-col items-center mb-6">
      <span style={{ fontSize: size, color }}>{emoji}</span>
      <h2 className="text-3xl font-bold mt-2">{name}</h2>
      <Progress value={(xp / (level * 100)) * 100} />
      <span className="text-lg">Level {level}</span>
    </div>
  );
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const COLORS = ["#1E90FF", "#00CED1", "#20B2AA", "#4682B4", "#5F9EA0"];

export default function App() {
  // --- Navigation ---
  const [loggedIn, setLoggedIn] = useState(false);

  // --- Login / Avatar ---
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [animal, setAnimal] = useState("dolphin");
  const [color, setColor] = useState("cyan");
  const [name, setName] = useState("FinBuddy");
  const [friends, setFriends] = useState([]);
  const [friendInput, setFriendInput] = useState("");

  // --- XP / Level ---
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  useEffect(() => {
    if (xp >= level * 100) setLevel((prev) => prev + 1);
  }, [xp, level]);

  // --- Personal Budget ---
  const [totalSavings, setTotalSavings] = useState(1000);
  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("General");
  const remainingSavings =
    totalSavings - transactions.reduce((sum, t) => sum + t.amount, 0);

  const handleAddTransaction = () => {
    if (!description || !amount) return;
    const parsed = parseFloat(amount);
    setTransactions([
      ...transactions,
      { id: Date.now(), description, amount: parsed, category, date: new Date() },
    ]);
    setDescription("");
    setAmount("");
    setCategory("General");
    setXp((prev) => prev + 10);
  };

  const handleRemoveTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
    setXp((prev) => prev + 5);
  };

  // --- Budget Allocation ---
  const goalCategories = ["Rent", "Groceries", "Wellness", "Fun", "Entertainment"];
  const [budgetAllocation, setBudgetAllocation] = useState({
    Rent: 400,
    Groceries: 200,
    Wellness: 100,
    Fun: 50,
    Entertainment: 50,
  });

  const handleSliderChange = (cat, value) => {
    const oldValue = budgetAllocation[cat];
    const diff = value - oldValue;
    const otherTotal = Object.entries(budgetAllocation)
      .filter(([k]) => k !== cat)
      .reduce((sum, [k, v]) => sum + v, 0);
    const scale = otherTotal - diff > 0 ? (otherTotal - diff) / otherTotal : 0;
    const newAlloc = {};
    Object.entries(budgetAllocation).forEach(([k, v]) => {
      if (k === cat) newAlloc[k] = value;
      else newAlloc[k] = Math.round(v * scale);
    });
    setBudgetAllocation(newAlloc);
  };

  // --- Weekly Calendar ---
  const [currentWeekStart, setCurrentWeekStart] = useState(() => {
    const now = new Date();
    const day = now.getDay();
    const start = new Date(now);
    start.setDate(now.getDate() - day);
    return start;
  });
  const [calendarData, setCalendarData] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const currentWeekKey = currentWeekStart.toDateString();
  const weekData =
    calendarData[currentWeekKey] ||
    Array(7)
      .fill(null)
      .map((_, i) => ({
        date: new Date(currentWeekStart.getTime() + i * 86400000),
        transactions: [],
      }));
  const prevWeek = () =>
    setCurrentWeekStart(new Date(currentWeekStart.getTime() - 7 * 86400000));
  const nextWeek = () =>
    setCurrentWeekStart(new Date(currentWeekStart.getTime() + 7 * 86400000));

  // --- Group Projects ---
  const [groupProjects, setGroupProjects] = useState([
    { id: 1, title: "Trip to Hawaii", totalGoal: 200, contributors: [{ name: "Alice", contribution: 50 }] },
    { id: 2, title: "Room Renovation", totalGoal: 100, contributors: [{ name: "Bob", contribution: 30 }] },
  ]);

  const addGroupProject = () =>
    setGroupProjects([
      ...groupProjects,
      { id: Date.now(), title: "New Project", totalGoal: 100, contributors: [] },
    ]);

  const addContributor = (projectId) =>
    setGroupProjects(
      groupProjects.map((p) =>
        p.id === projectId
          ? { ...p, contributors: [...p.contributors, { name: "New", contribution: 0 }] }
          : p
      )
    );

  const updateContributor = (projectId, index, field, value) => {
    setGroupProjects(
      groupProjects.map((p) => {
        if (p.id !== projectId) return p;
        const newContribs = [...p.contributors];
        if (field === "contribution") {
          let parsed = Math.min(
            parseFloat(value) || 0,
            p.totalGoal -
              p.contributors.reduce((sum, c, i) => (i !== index ? sum + c.contribution : sum), 0)
          );
          newContribs[index] = { ...newContribs[index], contribution: parsed };
        } else newContribs[index] = { ...newContribs[index], name: value };
        return { ...p, contributors: newContribs };
      })
    );
  };

  const removeContributor = (projectId, index) =>
    setGroupProjects(
      groupProjects.map((p) =>
        p.id === projectId
          ? { ...p, contributors: p.contributors.filter((_, i) => i !== index) }
          : p
      )
    );

  // --- Landing Page ---
  if (!loggedIn)
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-cyan-800 text-white flex flex-col items-center justify-center p-6">
        <motion.h1 className="text-5xl font-bold mb-6">🌊 FinPal</motion.h1>
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 w-full max-w-md flex flex-col gap-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="p-2 rounded-md text-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 rounded-md text-black"
          />
          <h3 className="text-xl font-semibold mt-2">Customize your avatar</h3>
          <select
            value={animal}
            onChange={(e) => setAnimal(e.target.value)}
            className="p-2 rounded-md text-black"
          >
            <option value="dolphin">🐬 Dolphin</option>
            <option value="whale">🐋 Whale</option>
            <option value="diver">🤿 Diver</option>
          </select>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-full h-10 p-1"
          />
          <input
            type="text"
            placeholder="Character Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 rounded-md text-black"
          />
          <h3 className="text-xl font-semibold mt-2">Add Friends</h3>
          <div className="flex gap-2">
            <input
              type="text"
              value={friendInput}
              onChange={(e) => setFriendInput(e.target.value)}
              placeholder="Friend Name"
              className="p-2 rounded-md text-black flex-1"
            />
            <button
              onClick={() => {
                if (friendInput) setFriends([...friends, friendInput]);
                setFriendInput("");
              }}
              className="bg-cyan-600 px-4 py-2 rounded-lg"
            >
              ➕
            </button>
          </div>
          <p>Friends: {friends.join(", ")}</p>
          <button
            onClick={() => setLoggedIn(true)}
            className="bg-cyan-600 px-4 py-2 rounded-lg mt-4"
          >
            Enter FinPal
          </button>
        </div>
      </div>
    );

  // --- Main App JSX ---
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-cyan-800 text-white p-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <motion.h1 className="text-5xl font-bold text-center mb-8">🌊 FinPal</motion.h1>
        <button
          onClick={() => setLoggedIn(false)}
          className="bg-blue-700 px-4 py-2 rounded-lg mb-4"
        >
          Logout / Back to Landing
        </button>

        <Avatar animal={animal} xp={xp} level={level} color={color} name={name} />

        {/* Personal Budget */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl">
          <h2 className="text-2xl font-bold mb-2">Personal Budget</h2>
          <div className="flex flex-col sm:flex-row gap-2 mb-4">
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="p-2 rounded-md text-black flex-1"
            />
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="p-2 rounded-md w-28 text-black"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="p-2 rounded-md text-black"
            >
              {["General", "Rent", "Groceries", "Wellness", "Fun", "Entertainment"].map(
                (c) => (
                  <option key={c}>{c}</option>
                )
              )}
            </select>
            <button
              onClick={handleAddTransaction}
              className="bg-cyan-600 px-4 py-2 rounded-lg"
            >
              Add
            </button>
          </div>
          <p>Total Savings Remaining: ${remainingSavings.toFixed(2)}</p>
          <ul className="space-y-2 mt-2">
            {transactions.map((t) => (
              <li
                key={t.id}
                className="flex justify-between items-center bg-blue-800/50 p-2 rounded-lg"
              >
                <span>{t.description} ({t.category})</span>
                <span>${t.amount}</span>
                <button
                  onClick={() => handleRemoveTransaction(t.id)}
                  className="bg-red-600 px-2 py-1 rounded-lg"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Budget Allocation */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">Personal Goals / Budget Allocation</h2>
          {goalCategories.map((cat) => (
            <div key={cat} className="mb-2">
              <span className="font-semibold">{cat}: ${budgetAllocation[cat]}</span>
              <input
                type="range"
                min={0}
                max={totalSavings}
                value={budgetAllocation[cat]}
                onChange={(e) => handleSliderChange(cat, parseInt(e.target.value))}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Weekly Calendar */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">Weekly Spending Calendar</h2>
          <div className="flex justify-between mb-2">
            <button onClick={prevWeek} className="bg-blue-700 px-3 py-1 rounded-lg">Previous Week</button>
            <span>{currentWeekStart.toDateString()}</span>
            <button onClick={nextWeek} className="bg-blue-700 px-3 py-1 rounded-lg">Next Week</button>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekData.map((day, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedDay(day)}
                className="p-2 bg-blue-800/50 rounded-lg cursor-pointer"
              >
                <span className="font-semibold">{WEEKDAYS[day.date.getDay()]}</span>
                <span className="block">{day.date.getDate()}</span>
              </div>
            ))}
          </div>
          {selectedDay && (
            <div className="mt-2 bg-blue-900/50 p-2 rounded-lg">
              <h3 className="font-semibold">Transactions for {selectedDay.date.toDateString()}</h3>
              <ul>
                {selectedDay.transactions.length === 0 ? <li>No transactions</li> : selectedDay.transactions.map((t, idx) => (
                  <li key={idx}>{t.description}: ${t.amount} ({t.category})</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Group Projects */}
        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4">Group Projects</h2>
          <button
            onClick={addGroupProject}
            className="bg-cyan-600 px-4 py-2 rounded-lg mb-4"
          >
            + Add New Project
          </button>
          <div className="flex flex-wrap gap-6">
            {groupProjects.map((project) => {
              const totalContributed = project.contributors.reduce(
                (sum, c) => sum + c.contribution,
                0
              );
              const pieData = project.contributors.map((c) => ({
                name: c.name,
                value: c.contribution,
              }));
              return (
                <div
                  key={project.id}
                  className="bg-blue-800/50 p-4 rounded-2xl w-80 flex flex-col gap-2"
                >
                  {/* Editable Project Title */}
                  <input
                    type="text"
                    value={project.title}
                    onChange={(e) =>
                      setGroupProjects(
                        groupProjects.map((p) =>
                          p.id === project.id ? { ...p, title: e.target.value } : p
                        )
                      )
                    }
                    className="p-2 rounded-md text-black w-full font-semibold text-lg"
                  />

                  {/* Total Goal Input */}
                  <div className="flex items-center gap-2">
                    <span>Total Goal: </span>
                    <input
                      type="number"
                      value={project.totalGoal}
                      onChange={(e) =>
                        setGroupProjects(
                          groupProjects.map((p) =>
                            p.id === project.id
                              ? { ...p, totalGoal: parseFloat(e.target.value) }
                              : p
                          )
                        )
                      }
                      className="p-1 rounded-md text-black w-24"
                    />
                  </div>

                  {/* Contributors */}
                  <div className="flex flex-col gap-2">
                    {project.contributors.map((c, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          value={c.name}
                          onChange={(e) =>
                            updateContributor(project.id, idx, "name", e.target.value)
                          }
                          className="p-1 rounded-md text-black flex-1"
                        />
                                        <input
                                          type="number"
                                          value={c.contribution}
                                          onChange={(e) =>
                                            updateContributor(project.id, idx, "contribution", e.target.value)
                                          }
                                          className="p-1 rounded-md text-black w-20"
                                        />
                                        <button
                                          onClick={() => removeContributor(project.id, idx)}
                                          className="bg-red-600 px-2 py-1 rounded-lg"
                                        >
                                          Remove
                                        </button>
                                      </div>
                                    ))}
                                    <button
                                      onClick={() => addContributor(project.id)}
                                      className="bg-cyan-600 px-2 py-1 rounded-lg mt-2"
                                    >
                                      + Add Contributor
                                    </button>
                                  </div>
                
                                  {/* Pie Chart */}
                                  <PieChart width={200} height={200}>
                                    <Pie
                                      data={pieData}
                                      cx={100}
                                      cy={100}
                                      innerRadius={40}
                                      outerRadius={80}
                                      fill="#8884d8"
                                      dataKey="value"
                                      label
                                    >
                                      {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                      ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                  </PieChart>
                                  <span>
                                    Total Contributed: ${totalContributed} / ${project.totalGoal}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
      </div>
    </div>
  );
}
