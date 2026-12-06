function Summary({ expenses }) {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const count = expenses.length

  return (
    <div className="summary">
      <p className="summary-total">
        Total: <strong>₦{total.toLocaleString()}</strong>
      </p>
      <p className="summary-count">
        {count} {count === 1 ? 'expense' : 'expenses'}
      </p>
    </div>
  )
}

export default Summary
