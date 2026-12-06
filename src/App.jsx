<<<<<<< HEAD
import { useState, useEffect } from 'react';
import ExpenseList from './components/ExpenseList.jsx';
import ExpenseForm from './components/ExpenseForm.jsx';
import Summary from './components/Summary.jsx';


const STORAGE_KEY = 'pocket-expenses'
const FILTERS = ['All', 'Food', 'Transport', 'Bills', 'Other']

const INITIAL_EXPENSES = [
      { id: 1, title: 'Groceries', amount: 5000, Category: 'Food'},
      { id: 2, title: 'Dinner', amount: 3000, Category: 'Food'},
      { id: 3, title: 'Gas', amount: 1000, Category: 'Transportation'},
    ]

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return INITIAL_EXPENSES
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : INITIAL_EXPENSES
  } catch {
    return INITIAL_EXPENSES
  }
}

function App() {
    const [expenses, setExpenses] = useState(() => loadExpenses())
      const [filter, setFilter] = useState('All')


    useEffect(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
        } catch {
          // storage full or blocked - the app still works for this session
        }
      }, [expenses])
    
  
    function handleAddExpense(newExpense) {
      setExpenses([...expenses, newExpense])
    }


    function handleDeleteExpense(id) {
      setExpenses(expenses.filter((expense) => expense.id !== id))
    }

  const visibleExpenses =
    filter === 'All'
      ? expenses
      : expenses.filter((expense) => expense.category === filter)


 return (
    <div className="app">
      <h1 className="app-title">Pocket Expense Tracker</h1>

      <ExpenseForm onAdd={handleAddExpense} />
      <div className="toolbar">
        <Summary expenses={visibleExpenses} />
        <label className="filter">
          <span>Filter</span>
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            {FILTERS.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ExpenseList expenses={visibleExpenses} onDelete={handleDeleteExpense} />
=======
function App() {
  return (
    <div className="App">
      <h1>Pocket Expense Tracker</h1>.
>>>>>>> 045edd61b0d40b83f762f9c97391f0ecf805fa97
    </div>
  );
}
export default App