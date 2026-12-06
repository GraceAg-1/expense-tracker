import { useState } from 'react';

 const CATEGORIES = ['Food', 'Transport', 'Bills', 'Other']

function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [error, setError] = useState('')
  

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || amount === '') return;



   const cleanTitle = title.trim();
   const cleanAmount = Number(amount);
   setError('');
   if (cleanTitle === '') {
      setError('Please enter what you bought.')
      return
    }
    if (!(cleanAmount > 0)) {
      setError('Amount must be greater than 0.')
      return
    }
    if (onAdd) {
     onAdd({ title: title.trim(), amount: Number(amount), category });
   }

    setTitle('');
    setAmount('');
    setCategory('Food');
  }

  return (
    <form className="expense-form" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label className="field field-grow">
          <span>What did you buy?</span>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Bread"
          />
        </label>

        <label className="field">
          <span>Amount (₦)</span>
          <input
            type="number"
            min="0"
            step="any"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
          />
        </label>

        <label className="field">
          <span>Category</span>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="btn btn-add">
          Add
        </button>
      </div>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
  
export default ExpenseForm